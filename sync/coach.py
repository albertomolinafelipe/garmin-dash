"""Training summaries and reviewed plan changes for a local coach. Dates follow the local timezone."""

import argparse
import json
import os
import sys
from datetime import date, datetime, time, timedelta

import requests

from coach_auth import credentials, login, logout
from coach_plan import CATALOG, METRICS, STATE, CoachError, apply_plan, week
from garmin_sync.config import load_dotenv

PROFILE = """query Profile { athlete_profiles(limit: 1) { about } }"""
UPDATES = """
query Updates($where: athlete_updates_bool_exp!, $limit: Int!, $offset: Int!) {
  updates: athlete_updates(where: $where, order_by: [{date: desc}, {id: desc}], limit: $limit, offset: $offset) {
    id date body
  }
}
"""
HISTORY = """
query History($start: timestamptz!, $end: timestamptz!, $weeks: [String!]!) {
  activities(where: {start_time: {_gte: $start, _lt: $end}}) {
    start_time activity_type subtype duration_s distance_m elevation_gain_m
  }
  week_objectives(where: {week: {_in: $weeks}}) {
    week sport metric target planner_managed
  }
}
"""
SEASON = """
query Season($monday: date!) {
  seasons(where: {start_week: {_lte: $monday}, end_week: {_gte: $monday}}) {
    id name start_week end_week
    training_blocks(order_by: {start_week: asc}) {
      id name intention start_week end_week period { name }
    }
  }
}
"""
WEEKS = """
query Weeks($start: date!, $end: date!, $weeks: [String!]!) {
  training_weeks(where: {start_week: {_gte: $start, _lte: $end}}) {
    start_week week_type
  }
  week_objectives(where: {week: {_in: $weeks}}) {
    week sport metric target planner_managed
  }
}
"""
SCHEDULE = """
query Schedule($start: date!, $end: date!) {
  day_plans(where: {date: {_gte: $start, _lte: $end}}, order_by: [{date: asc}, {id: asc}]) {
    id date sport note
  }
}
"""
RACES = """
query Races($date: date!) {
  races(where: {date: {_gte: $date}}, order_by: {date: asc}) {
    id date name priority distance_m elevation_gain_m
  }
}
"""
RECOVERY = """
query Recovery($start: date!, $end: date!) {
  sleep(where: {calendar_date: {_gte: $start, _lte: $end}}) {
    calendar_date total_sleep_s sleep_score resting_hr
  }
  daily_hrv(where: {calendar_date: {_gte: $start, _lte: $end}}) {
    calendar_date last_night_avg weekly_avg status
  }
  training_readiness(where: {calendar_date: {_gte: $start, _lte: $end}},
    distinct_on: [calendar_date], order_by: [{calendar_date: asc}, {timestamp: desc}]) {
    calendar_date timestamp score level acute_load
  }
}
"""


def query(document, variables):
    url, headers = credentials()
    try:
        response = requests.post(
            url,
            headers=headers,
            json={"query": document, "variables": variables},
            timeout=20,
            allow_redirects=False,
        )
        if response.status_code != 200:
            raise CoachError(
                f"Hasura returned HTTP {response.status_code}. Check the endpoint and credentials."
            )
        body = response.json()
    except requests.RequestException:
        raise CoachError("Cannot reach Hasura or parse its response.") from None
    # Pre-22 databases only have standalone Calendar objectives. Never
    # downgrade a mutation or a validation request to the older schema.
    if isinstance(body, dict) and any(
        "field 'planner_managed' not found" in error.get("message", "")
        for error in body.get("errors") or []
    ):
        if document in (WEEKS, HISTORY):
            return query(
                document.replace(" target planner_managed", " target"), variables
            )
        if document == STATE:
            raise CoachError(
                "Planner writes require migration 22 and access to planner_managed."
            )
    if isinstance(body, dict) and any(
        error.get("extensions", {}).get("code")
        in ("invalid-jwt", "invalid-headers", "access-denied")
        for error in body.get("errors") or []
    ):
        raise CoachError(
            "Hasura rejected access. Check your account permissions and sign in again or replace COACH_ACCESS_TOKEN."
        )
    if (
        not isinstance(body, dict)
        or body.get("errors")
        or not isinstance(body.get("data"), dict)
    ):
        raise CoachError(
            "Hasura query failed. Check authentication, permissions and migrations."
        )
    return body["data"]


def monday(day):
    return day - timedelta(days=day.weekday())


def targets(rows):
    result = {}
    for row in rows:
        dimension = METRICS.get((row["sport"], row["metric"]))
        if not dimension:
            continue
        key, divisor = dimension
        entry = result.setdefault(row["week"], {"targets": {}, "calendar_managed": []})
        values = entry["targets"]
        values[key] = values.get(key, 0) + float(row["target"]) / divisor
        if not row.get("planner_managed") and key not in entry["calendar_managed"]:
            entry["calendar_managed"].append(key)
    return result


def season(day):
    seasons = query(SEASON, {"monday": monday(day).isoformat()})["seasons"]
    if not seasons:
        return {"season": None}
    plan = seasons[0]
    start, end = (date.fromisoformat(plan[k]) for k in ("start_week", "end_week"))
    dates = [start + timedelta(weeks=i) for i in range((end - start).days // 7 + 1)]
    data = query(
        WEEKS,
        {
            "start": start.isoformat(),
            "end": end.isoformat(),
            "weeks": [week(d) for d in dates],
        },
    )
    types = {r["start_week"]: r["week_type"] for r in data["training_weeks"]}
    goals = targets(data["week_objectives"])
    return {
        "season": plan,
        "weeks": [
            {
                "week": week(d),
                "start": d.isoformat(),
                "type": types.get(d.isoformat()),
                **goals.get(week(d), {}),
            }
            for d in dates
        ],
    }


def history(day, count):
    start = monday(day) - timedelta(weeks=count - 1)
    weeks = [week(start + timedelta(weeks=i)) for i in range(count)]

    def midnight(d):
        return datetime.combine(d, time.min).astimezone().isoformat()

    data = query(
        HISTORY,
        {
            "start": midnight(start),
            "end": midnight(day + timedelta(days=1)),
            "weeks": weeks,
        },
    )
    goals = targets(data["week_objectives"])
    totals = {
        w: {
            "week": w,
            "sessions": 0,
            "actual": {
                "distance_km": 0,
                "elevation_m": 0,
                "running_min": 0,
                "strength_min": 0,
                "mobility_min": 0,
                "climbing_min": 0,
                "other_min": 0,
            },
            **goals.get(w, {}),
        }
        for w in weeks
    }
    for row in data["activities"]:
        entry = totals[week(datetime.fromisoformat(row["start_time"]).astimezone())]
        entry["sessions"] += 1
        actual = entry["actual"]
        sport = (row["activity_type"] or "").lower()
        # Match categoryOf in dashboard/src/lib/activity-types.ts, including legacy yoga.
        if row["subtype"] in ("boulder", "route", "board", "mix") or sport in (
            "rock_climbing",
            "bouldering",
            "indoor_climbing",
            "climbing",
        ):
            key = "climbing_min"
        elif "running" in sport:
            key = "running_min"
            actual["distance_km"] += float(row["distance_m"] or 0) / 1000
            actual["elevation_m"] += float(row["elevation_gain_m"] or 0)
        elif sport in ("mobility", "yoga"):
            key = "mobility_min"
        elif "strength" in sport:
            key = "strength_min"
        else:
            key = "other_min"
        actual[key] += float(row["duration_s"] or 0) / 60
    for entry in totals.values():
        entry["actual"] = {k: round(v, 2) for k, v in entry["actual"].items()}
    return {"through": day.isoformat(), "weeks": list(totals.values())}


def recovery(day, count):
    start = day - timedelta(days=count - 1)
    data = query(RECOVERY, {"start": start.isoformat(), "end": day.isoformat()})
    days = {(start + timedelta(days=i)).isoformat(): {} for i in range(count)}
    for kind, rows in data.items():
        for row in rows:
            days[row["calendar_date"]][kind] = {
                k: v for k, v in row.items() if k != "calendar_date"
            }
    return {"days": days}


def objectives(day, count):
    report = history(day, count)
    for row in report["weeks"]:
        row["remaining"] = {
            key: round(value - row["actual"][key], 2)
            for key, value in row.get("targets", {}).items()
        }
    return report


def updates(args):
    where = {}
    if args.since:
        where["date"] = {"_gte": args.since.isoformat()}
    if args.search:
        # Treat the search as plain text, not a SQL wildcard pattern.
        text = args.search.replace("\\", "\\\\").replace("%", r"\%").replace("_", r"\_")
        where["body"] = {"_ilike": f"%{text}%"}
    return query(UPDATES, {"where": where, "limit": args.limit, "offset": args.offset})


def main(argv=None):
    parser = argparse.ArgumentParser(prog="coach", description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("login", help="Sign in with your dashboard account")
    commands.add_parser("logout", help="Revoke and remove the saved coach session")
    commands.add_parser(
        "catalog", help="List season IDs, training periods and sport codes"
    )
    commands.add_parser(
        "profile", help="Read the signed-in athlete's About me Markdown"
    )
    notes = commands.add_parser(
        "updates", help="Read dated profile notes, newest first"
    )
    notes.add_argument(
        "--limit",
        type=int,
        default=5,
        choices=range(1, 101),
        metavar="1..100",
        help="Number of entries (default: 5)",
    )
    notes.add_argument(
        "--offset", type=int, default=0, help="Skip this many matching entries"
    )
    notes.add_argument(
        "--since",
        type=date.fromisoformat,
        metavar="YYYY-MM-DD",
        help="Include this date and later",
    )
    notes.add_argument("--search", help="Case-insensitive text in update Markdown")
    apply = commands.add_parser(
        "apply", help="Preview a JSON patch or apply a reviewed preview"
    )
    apply.add_argument("file")
    apply.add_argument(
        "--confirm",
        metavar="TOKEN",
        help="Confirmation from the dry run; omit for preview",
    )
    for name, help_text in [
        ("schedule", "Daily workout plans starting on the reference date"),
        ("history", "Weekly actuals and objectives"),
        (
            "objectives",
            "Actuals, targets and remaining amounts through the reference date",
        ),
        ("season", "Saved blocks, week types and objectives"),
        ("races", "Upcoming races"),
        ("recovery", "Sleep, HRV and latest daily readiness"),
    ]:
        sub = commands.add_parser(name, help=help_text)
        sub.add_argument(
            "--date",
            type=date.fromisoformat,
            default=datetime.now().astimezone().date(),
            help="Reference date YYYY-MM-DD (default: today)",
        )
        if name in ("history", "objectives"):
            sub.add_argument(
                "--weeks",
                default=12 if name == "history" else 1,
                type=int,
                choices=range(1, 105),
                metavar="1..104",
            )
        if name in ("recovery", "schedule"):
            sub.add_argument(
                "--days", default=14, type=int, choices=range(1, 91), metavar="1..90"
            )
    args = parser.parse_args(argv)
    load_dotenv(only={"HASURA_GRAPHQL_URL", "COACH_AUTH_URL", "COACH_ACCESS_TOKEN"})
    try:
        if args.command == "login":
            result = login()
        elif args.command == "logout":
            result = logout()
        elif args.command == "profile":
            profiles = query(PROFILE, {})["athlete_profiles"]
            result = {"about": profiles[0]["about"] if profiles else ""}
        elif args.command == "updates":
            if args.offset < 0:
                parser.error("--offset cannot be negative")
            result = updates(args)
        elif args.command == "catalog":
            result = query(CATALOG, {})
        elif args.command == "apply":
            result = apply_plan(
                args.file, args.confirm, query, os.getenv("HASURA_GRAPHQL_URL")
            )
        elif args.command == "schedule":
            result = query(
                SCHEDULE,
                {
                    "start": args.date.isoformat(),
                    "end": (args.date + timedelta(days=args.days - 1)).isoformat(),
                },
            )
        elif args.command == "history":
            result = history(args.date, args.weeks)
        elif args.command == "objectives":
            result = objectives(args.date, args.weeks)
        elif args.command == "season":
            result = season(args.date)
        elif args.command == "recovery":
            result = recovery(args.date, args.days)
        else:
            result = query(RACES, {"date": args.date.isoformat()})
    except (EOFError, KeyboardInterrupt):
        print("coach: cancelled", file=sys.stderr)
        return 1
    except CoachError as exc:
        print(f"coach: {exc}", file=sys.stderr)
        return 1
    except (ValueError, OverflowError, KeyError, TypeError):
        print("coach: invalid date range or unexpected response.", file=sys.stderr)
        return 1
    print(json.dumps(result, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
