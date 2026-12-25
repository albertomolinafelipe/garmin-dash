"""Training summaries and reviewed plan changes for a local coach. Dates follow the local timezone."""

import argparse
import json
import os
import sys
from datetime import date, datetime, timedelta

import requests

from coach_auth import credentials, login, logout
from coach_plan import (
    CATALOG,
    DAY_STATE,
    DAY_TARGETS,
    METRICS,
    STATE,
    CoachError,
    apply_plan,
    week,
)
from garmin_sync import coach_notes, coach_reads
from garmin_sync.coach_metrics import record_session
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
    id name description start_week end_week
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
    id date sport note source effort duration_min distance_m elevation_gain_m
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
    calendar_date total_sleep_s sleep_score resting_hr avg_hrv start_time end_time
    deep_sleep_s light_sleep_s rem_sleep_s awake_s
  }
  daily_hrv(where: {calendar_date: {_gte: $start, _lte: $end}}) {
    calendar_date last_night_avg weekly_avg status last_night_5min_high
    baseline_balanced_low baseline_balanced_upper feedback_phrase
  }
  training_readiness(where: {calendar_date: {_gte: $start, _lte: $end}},
    distinct_on: [calendar_date], order_by: [{calendar_date: asc}, {timestamp: desc}]) {
    calendar_date timestamp score level acute_load recovery_time feedback_short
    sleep_score_factor_percent hrv_factor_percent acwr_factor_percent
    recovery_time_factor_percent stress_history_factor_percent sleep_history_factor_percent
  }
}
"""


def query(document, variables, *, connection=None):
    url, headers = connection or credentials()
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
    # Older deployments can still display schedules, but never silently write
    # coach suggestions as athlete-authored plans.
    errors = body.get("errors") if isinstance(body, dict) else None
    if errors and document in (SCHEDULE, STATE, DAY_STATE):
        missing = {
            field
            for field in ("source", *DAY_TARGETS)
            if any(
                f"field '{field}' not found in type: 'day_plans'"
                in error.get("message", "")
                for error in errors
            )
        }
        if missing:
            if "source" in missing:
                if document != SCHEDULE:
                    raise CoachError(
                        "Apply migration 27 and reload Hasura metadata before saving plans."
                    )
                data = query(
                    SCHEDULE.replace(" source " + " ".join(DAY_TARGETS), ""), variables
                )
                for row in data["day_plans"]:
                    row["source"] = "athlete"
                return data
            # Keep note-only plans usable while migration 28 rolls out.
            legacy = query(document.replace(" " + " ".join(DAY_TARGETS), ""), variables)
            if document != SCHEDULE:
                legacy["legacy_day_plans"] = True
            return legacy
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

    data = query(
        HISTORY,
        {
            "start": coach_reads.midnight(start),
            "end": coach_reads.midnight(day + timedelta(days=1)),
            "weeks": weeks,
        },
    )
    goals = targets(data["week_objectives"])
    totals = {
        w: {
            "week": w,
            "sessions": 0,
            "by_sport": {},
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
        record_session(entry, row)
    for entry in totals.values():
        for sport in entry["by_sport"].values():
            for key, value in sport.items():
                if value is not None:
                    sport[key] = round(value, 2)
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
        where["body"] = coach_reads.contains(args.search)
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
        "apply",
        help="Preview or confirm a season or standalone day-plan patch",
        description='For new workouts on any date, omit season: {"days":[{"date":"2027-01-03","note":"Rest"}]}. Preview first.',
    )
    apply.add_argument("file")
    apply.add_argument(
        "--confirm",
        metavar="TOKEN",
        help="Confirmation from the dry run; omit for preview",
    )
    coach_reads.add_reads(commands)
    coach_notes.register(commands)
    for name, help_text in [
        ("schedule", "Daily workout plans with athlete or coach source"),
        ("history", "Weekly actuals and objectives"),
        (
            "objectives",
            "Actuals, targets and remaining amounts through the reference date",
        ),
        ("season", "Saved blocks, week types and objectives"),
        ("races", "Upcoming events or --past with same-day performances"),
        ("recovery", "Sleep, HRV and latest daily readiness"),
    ]:
        sub = commands.add_parser(name, help=help_text)
        sub.add_argument(
            "--date",
            type=date.fromisoformat,
            default=datetime.now().astimezone().date(),
            help="Reference date YYYY-MM-DD (default: today)",
        )
        if name == "races":
            coach_reads.paging(sub, default=None)
            sub.add_argument(
                "--past",
                action="store_true",
                help="Before --date, latest first, with same-day performances",
            )
            sub.add_argument(
                "--performances",
                action="store_true",
                help="Include same-day activity details from --date forward",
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
        elif args.command == "notes":
            if args.action == "apply":
                result = coach_notes.apply_recap(args, query, credentials())
            else:
                result = coach_notes.read(args, query)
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
        elif args.command == "races" and not (
            args.past or args.performances or args.offset or args.limit is not None
        ):
            result = query(RACES, {"date": args.date.isoformat()})
        else:
            result = coach_reads.read(query, args)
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
