"""Read-only coaching queries. Only fixed field lists are interpolated into GraphQL."""

import argparse
import math
from datetime import date, datetime, time, timedelta
from itertools import islice

from coach_plan import CoachError, week

from .coach_metrics import DEFAULT_BANDS, SPORTS, category, splits, zones

SUMMARY = """id name start_time activity_type subtype duration_s distance_m elevation_gain_m
 avg_hr max_hr avg_speed_mps feeling effort samples_synced_at"""
NOTES = """ notes focus hard_tries weather food_during food_after caffeine strength_exercises shoe_id"""
DETAIL = (
    SUMMARY
    + NOTES
    + """ garmin_activity_id avg_power_w calories synced_at
 shoe { id name } gap { gap_ratio }"""
)
ACTIVITIES = """query Activities($where: activities_bool_exp!, $limit:Int!, $offset:Int!) {
 activities(where:$where, order_by:[{start_time:desc_nulls_last},{id:desc}], limit:$limit, offset:$offset) {
 FIELDS
 }
}"""
ACTIVITY = """query Activity($id:bigint!){activity:activities_by_pk(id:$id){ FIELDS }}""".replace(
    "FIELDS", DETAIL
)
SAMPLES = """query Samples($where:activity_samples_bool_exp!, $limit:Int!, $offset:Int!){
 samples:activity_samples(where:$where, order_by:{recorded_at:asc},limit:$limit,offset:$offset){
 recorded_at elapsed_s distance_m altitude_m hr }
}"""
RACE_FIELDS = "id date name priority distance_m elevation_gain_m"
RACE = "query Race($id:bigint!){race:races_by_pk(id:$id){" + RACE_FIELDS + "}}"
EVENTS = """query Events($where:races_bool_exp!, $order:order_by!, $limit:Int!, $offset:Int!){
 races(where:$where,order_by:[{date:$order},{id:asc}],limit:$limit,offset:$offset){ FIELDS }
}""".replace("FIELDS", RACE_FIELDS)
JOURNAL = """query Journal($where:journal_entries_bool_exp!, $limit:Int!, $offset:Int!){
 journal_entries(where:$where,order_by:[{start_date:desc},{id:desc}],limit:$limit,offset:$offset){
 id kind start_date end_date title note severity data }
}"""
WEEKLY = """query Weekly($weeks:[String!]!){
 week_notes(where:{week:{_in:$weeks}},order_by:{week:desc}){week note}
 week_objectives(where:{week:{_in:$weeks}},order_by:[{week:desc},{id:asc}]){id week sport metric target notes planner_managed}
}"""
SEGMENT_FIELDS = (
    "id name sport source_activity_id length_m elevation_gain_m elevation_delta_m"
)
SEGMENTS = """query Segments($limit:Int!, $offset:Int!){
 segments(order_by:{id:desc},limit:$limit,offset:$offset){ FIELDS efforts_aggregate {aggregate {count}} }
}""".replace("FIELDS", SEGMENT_FIELDS)
SEGMENT = """query Segment($id:bigint!, $limit:Int!, $offset:Int!){
 segment:segments_by_pk(id:$id){ FIELDS
 efforts(order_by:[{started_at:desc},{id:desc}],limit:$limit,offset:$offset){
 id activity_id started_at ended_at elapsed_s distance_m avg_hr max_hr ascent_m descent_m } }
}""".replace("FIELDS", SEGMENT_FIELDS)
SHOES = """query Shoes($limit:Int!, $offset:Int!){
 shoes(order_by:{id:desc},limit:$limit,offset:$offset){id name sport starting_km archived
 activities_aggregate {aggregate {count sum {distance_m}}} }
}"""
TRENDS = """query Trends {
 gap_curve(order_by:{grade_pct:asc}) { grade_pct factor windows activities }
 gap_trend(order_by:{quarter:desc}) { quarter uphill_index uphill_windows downhill_index downhill_windows }
}"""


def boundaries(text):
    values = tuple(int(v) for v in text.split(","))
    if len(values) != 4 or not 0 < values[0] < values[1] < values[2] < values[3] <= 300:
        raise argparse.ArgumentTypeError(
            "expected four increasing bpm boundaries, e.g. 120,140,160,170"
        )
    return values


def paging(parser, default: int | None = 20):
    parser.add_argument(
        "--limit",
        type=int,
        choices=range(1, 101),
        metavar="1..100",
        default=default,
        help="Rows per page (default 20)"
        if default
        else "Rows per page (all upcoming or 20 with --past/--performances)",
    )
    parser.add_argument("--offset", type=int, default=0, help="Skip matching rows")


def dates(parser):
    start = parser.add_mutually_exclusive_group()
    start.add_argument(
        "--from",
        "--since",
        dest="start",
        type=date.fromisoformat,
        metavar="YYYY-MM-DD",
        help="First day, inclusive",
    )
    start.add_argument(
        "--weeks",
        type=int,
        choices=range(1, 105),
        metavar="1..104",
        help="Trailing 7-day periods ending on --to or today",
    )
    parser.add_argument(
        "--to",
        type=date.fromisoformat,
        metavar="YYYY-MM-DD",
        help="Last day, inclusive",
    )


def add_reads(commands):
    for name, description in [
        ("activities", "Find sessions by sport, distance, date or text"),
        ("annotations", "Find sessions with ratings, notes or other annotations"),
        ("strength", "Strength sessions and exercise logs"),
        ("journal", "Calendar entries overlapping a date range"),
        ("zones", "Time in HR bands (default: last 7 days of running)"),
    ]:
        p = commands.add_parser(name, help=description, description=description)
        dates(p)
        if name != "zones":
            paging(p)
            p.add_argument("--search", help="Literal text in title/name or notes")
        if name == "journal":
            p.add_argument(
                "--kind", help="e.g. injury, feeling, trip, illness, life, note"
            )
        elif name != "strength":
            p.add_argument(
                "--sport",
                choices=SPORTS,
                default="running" if name == "zones" else None,
            )
            if name == "zones":
                p.add_argument(
                    "--bands",
                    type=boundaries,
                    default=DEFAULT_BANDS,
                    help="Four bpm boundaries (default 120,140,160,170)",
                )
            else:
                p.add_argument("--subtype", help="Exact recorded subtype")
                p.add_argument("--min-distance", type=float, metavar="KM")
                if name == "activities":
                    p.add_argument(
                        "--annotated",
                        action="store_true",
                        help="Require at least one annotation",
                    )
    for name, desc in [
        ("segments", "Saved routes and effort counts"),
        ("segment", "Route and recorded passes, newest first"),
        ("shoes", "Gear and linked mileage"),
        ("race", "Race and same-day performance"),
        ("activity", "Summary, annotations, GAP and optional FIT analysis"),
    ]:
        p = commands.add_parser(name, help=desc, description=desc)
        if name in ("segment", "race", "activity"):
            p.add_argument("id", type=int, help="Internal record ID")
        if name != "race":
            paging(p)
        if name == "activity":
            p.add_argument(
                "--zones",
                action="store_true",
                help="Summarize time in heart rate bands",
            )
            p.add_argument(
                "--bands",
                type=boundaries,
                help="Override bpm boundaries and include zones",
            )
            p.add_argument(
                "--splits",
                action="store_true",
                help="Estimate elapsed kilometre splits",
            )
            p.add_argument(
                "--streams",
                action="store_true",
                help="Include a page of FIT samples without coordinates",
            )
    commands.add_parser(
        "trends", help="Personal grade factors and quarterly uphill/downhill indices"
    )
    p = commands.add_parser(
        "weekly",
        help="Weekly Calendar notes and all objectives, including non-Planner targets",
    )
    p.add_argument(
        "--date", type=date.fromisoformat, default=datetime.now().astimezone().date()
    )
    p.add_argument(
        "--weeks", type=int, choices=range(1, 105), metavar="1..104", default=4
    )


def page(args):
    return {"limit": args.limit or 20, "offset": args.offset}


def midnight(day):
    return datetime.combine(day, time.min).astimezone().isoformat()


def time_filter(start, end) -> dict:
    span = {}
    if start:
        span["_gte"] = midnight(start)
    if end:
        span["_lt"] = midnight(end + timedelta(days=1))
    return {"start_time": span} if span else {}


def contains(text):
    escaped = text.replace("\\", "\\\\").replace("%", r"\%").replace("_", r"\_")
    return {"_ilike": f"%{escaped}%"}


def rows(query, document, where, key, chunk=200):
    offset = 0
    while True:
        batch = query(document, {"where": where, "limit": chunk, "offset": offset})[key]
        yield from batch
        if len(batch) < chunk:
            return
        offset += chunk


def decorate(row):
    row["sport"] = category(row)
    row["local_date"] = (
        datetime.fromisoformat(row["start_time"]).astimezone().date().isoformat()
        if row["start_time"]
        else None
    )
    if (
        row.get("gap")
        and row["gap"]["gap_ratio"] is not None
        and row["distance_m"] is not None
    ):
        row["gap_distance_m"] = round(
            float(row["distance_m"]) * float(row["gap"]["gap_ratio"]), 2
        )
    return row


def find_sessions(query, args):
    where = time_filter(args.start, args.to)
    conditions = []
    if getattr(args, "search", None):
        conditions.append(
            {"_or": [{k: contains(args.search)} for k in ("name", "notes")]}
        )
    if getattr(args, "subtype", None):
        where["subtype"] = {"_eq": args.subtype}
    distance = getattr(args, "min_distance", None)
    if distance is not None:
        if not math.isfinite(distance * 1000) or distance < 0:
            raise CoachError("Minimum distance must be finite and nonnegative.")
        where["distance_m"] = {"_gte": distance * 1000}
    if args.command == "annotations" or getattr(args, "annotated", False):
        conditions.append(
            {
                "_or": [
                    {key: {"_is_null": False}}
                    for key in ("feeling", "effort", *NOTES.split())
                ]
            }
        )
    if conditions:
        where["_and"] = conditions
    fields = SUMMARY if args.command in ("activities", "zones") else SUMMARY + NOTES
    document = ACTIVITIES.replace("FIELDS", fields)
    sport = "strength" if args.command == "strength" else args.sport
    if not sport:
        return [
            decorate(r)
            for r in query(document, {"where": where, **page(args)})["activities"]
        ]
    # Normalized sport depends on both Garmin type and user subtype. Page after filtering.
    matching = (
        decorate(r)
        for r in rows(query, document, where, "activities")
        if category(r) == sport
    )
    if args.command == "zones":
        return list(matching)
    return list(islice(matching, args.offset, args.offset + args.limit))


def fit_rows(query, session_id):
    return rows(query, SAMPLES, {"activity_id": {"_eq": session_id}}, "samples", 5000)


def activity(query, args):
    row = query(ACTIVITY, {"id": args.id})["activity"]
    if row is None:
        raise CoachError("Activity not found.")
    result = {"activity": decorate(row)}
    if args.zones or args.bands or args.splits:
        samples = list(fit_rows(query, args.id))
        result["sample_count"] = len(samples)
        if args.zones or args.bands:
            result["zones"] = zones(samples, args.bands or DEFAULT_BANDS)
        if args.splits:
            result["splits"] = splits(samples, 1000)
        if args.streams:
            result["samples"] = samples[args.offset : args.offset + args.limit]
    elif args.streams:
        result.update(
            query(SAMPLES, {"where": {"activity_id": {"_eq": args.id}}, **page(args)})
        )
    return result


def zone_report(query, args):
    sessions = find_sessions(query, args)
    report = zones([], args.bands)
    report.update(
        sessions=len(sessions),
        sessions_with_hr=0,
        sport=args.sport,
        start=args.start.isoformat(),
        end=args.to.isoformat(),
    )
    for row in sessions:
        one = zones(fit_rows(query, row["id"]), args.bands)
        report["sessions_with_hr"] += int(one["valid_s"] > 0)
        for key in ("valid_s", "excluded_s"):
            report[key] += one[key]
        for i, value in enumerate(one["seconds"]):
            report["seconds"][i] += value
    return report


def performances(query, events):
    if not events:
        return
    days = {date.fromisoformat(e["date"]) for e in events}
    where = {"_or": [time_filter(d, d) for d in sorted(days)]}
    by_day = {}
    for row in rows(query, ACTIVITIES.replace("FIELDS", DETAIL), where, "activities"):
        decorate(row)
        by_day.setdefault(row["local_date"], []).append(row)
    for event in events:
        matches = by_day.get(event["date"], [])
        event["performance"] = matches[0] if len(matches) == 1 else None
        event["match"] = (
            "same_day" if len(matches) == 1 else "ambiguous" if matches else "missing"
        )
        if len(matches) > 1:
            event["candidate_ids"] = [m["id"] for m in matches]


def read(query, args):
    cmd = args.command
    if not 0 <= getattr(args, "offset", 0) <= 2**31 - 1:
        raise CoachError("Offset must be between 0 and 2147483647.")
    if hasattr(args, "start"):
        if cmd == "zones":
            args.to = args.to or datetime.now().astimezone().date()
            if not args.start and not args.weeks:
                args.weeks = 1
        if args.weeks:
            args.to = args.to or datetime.now().astimezone().date()
            args.start = args.to - timedelta(days=args.weeks * 7 - 1)
        if args.start and args.to and args.start > args.to:
            raise CoachError("Start date must not follow end date.")
        if cmd == "zones" and (args.to - args.start).days >= 90:
            raise CoachError("Request at most 90 days of HR samples at once.")
    if cmd == "journal":
        where = {}
        if args.start:
            where["_or"] = [
                {"end_date": {"_is_null": True}},
                {"end_date": {"_gte": args.start.isoformat()}},
            ]
        if args.to:
            where["start_date"] = {"_lte": args.to.isoformat()}
        if args.kind:
            where["kind"] = {"_eq": args.kind}
        if args.search:
            where["_and"] = [
                {"_or": [{k: contains(args.search)} for k in ("title", "note")]}
            ]
        return query(JOURNAL, {"where": where, **page(args)})
    if cmd in ("activities", "annotations", "strength"):
        return {"activities": find_sessions(query, args)}
    if cmd == "activity":
        return activity(query, args)
    if cmd == "zones":
        return zone_report(query, args)
    if cmd == "weekly":
        return query(
            WEEKLY,
            {
                "weeks": [
                    week(args.date - timedelta(weeks=i)) for i in range(args.weeks)
                ]
            },
        )
    if cmd == "race":
        data = query(RACE, {"id": args.id})
        if not data["race"]:
            raise CoachError("Race not found.")
        performances(query, [data["race"]])
        return data
    if cmd == "races":
        op = "_lt" if args.past else "_gte"
        data = query(
            EVENTS,
            {
                "where": {"date": {op: args.date.isoformat()}},
                "order": "desc" if args.past else "asc",
                **page(args),
            },
        )
        if args.past or args.performances:
            performances(query, data["races"])
        return data
    if cmd == "trends":
        return query(TRENDS, {})
    if cmd == "segments":
        return query(SEGMENTS, page(args))
    if cmd == "segment":
        data = query(SEGMENT, {"id": args.id, **page(args)})
        if not data["segment"]:
            raise CoachError("Segment not found.")
        return data
    if cmd == "shoes":
        data = query(SHOES, page(args))
        for shoe in data["shoes"]:
            stats = shoe.pop("activities_aggregate")["aggregate"]
            shoe["sessions"] = stats["count"]
            shoe["lifetime_km"] = round(
                float(shoe["starting_km"])
                + float(stats["sum"]["distance_m"] or 0) / 1000,
                2,
            )
        return data
    raise CoachError("Unknown read command.")
