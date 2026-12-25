"""Compile a reviewed season or standalone day-plan patch into one transaction on the default Hasura source."""

import hashlib
import json
import math
from datetime import date, timedelta
from pathlib import Path


class CoachError(Exception):
    """An actionable message safe to print to stderr."""


def week(day):
    year, number, _ = day.isocalendar()
    return f"{year}-W{number:02}"


# Same dimensions and conversions as the Planner. Absent targets stay absent.
METRICS = {
    ("running", "distance"): ("distance_km", 1000),
    ("running", "elevation"): ("elevation_m", 1),
    ("strength", "duration"): ("strength_min", 60),
    ("mobility", "duration"): ("mobility_min", 60),
}
CATALOG = """query Catalog {
  seasons(order_by: {start_week: asc}) {id name start_week end_week}
  training_periods(order_by: {name: asc}) {id name}
  sports(order_by: {sort_order: asc}) {value}
}"""
DAY_TARGETS = ("effort", "duration_min", "distance_m", "elevation_gain_m")
DAY_FIELDS = {"date", "sport", "note", *DAY_TARGETS}
DAY_STATE = """query DayState($dates: [date!]!) {
  sports(order_by: {value: asc}) {value}
  day_plans(where:{date:{_in:$dates}}, order_by:{id:asc}) {id date note sport source effort duration_min distance_m elevation_gain_m}
}"""
STATE = """query PlanState($start: date!, $end: date!, $weeks: [String!]!) {
  training_blocks(where: {start_week: {_lte: $end}, end_week: {_gte: $start}},order_by:{id:asc}) {
    id season_id period_id name intention start_week end_week
  }
  training_weeks(where:{start_week:{_gte:$start,_lte:$end}},order_by:{start_week:asc}) { start_week week_type }
  week_objectives(where:{week:{_in:$weeks}},order_by:{id:asc}) {week sport metric target planner_managed}
  day_plans(where:{date:{_gte:$start,_lte:$end}},order_by:{id:asc}) {id date note sport source effort duration_min distance_m elevation_gain_m}
}"""


def check(ok, message):
    if not ok:
        raise CoachError(message)


def unique_fields(pairs):
    check(len(pairs) == len(dict(pairs)), "Duplicate JSON key.")
    return dict(pairs)


def fields(obj, allowed, required=()):
    check(isinstance(obj, dict), "Expected a JSON object.")
    check(
        not (obj.keys() - set(allowed)),
        f"Allowed fields: {', '.join(sorted(allowed))}.",
    )
    for key in required:
        check(key in obj, f"Missing {key}.")
    for key in ("name", "note", "intention"):
        if key in obj and not (key in ("intention", "note") and obj[key] is None):
            check(
                isinstance(obj[key], str) and obj[key].strip(),
                f"{key} must be nonempty text.",
            )
    if "id" in obj:
        check(
            type(obj["id"]) is int and obj["id"] > 0, "Expected a positive integer id."
        )


def parse_date(value, *, monday=False):
    try:
        d = date.fromisoformat(value)
    except (TypeError, ValueError):
        raise CoachError("Expected a date in YYYY-MM-DD format.") from None
    check(value == d.isoformat(), "Use YYYY-MM-DD dates.")
    check(not monday or d.weekday() == 0, "Week dates must be Mondays.")
    return d


def bounds(obj):
    first, last = (
        parse_date(obj.get(key), monday=True) for key in ("start_week", "end_week")
    )
    check(first <= last, "End week precedes start week.")
    return first, last


def overlaps(a, b):
    return a["start_week"] <= b["end_week"] and b["start_week"] <= a["end_week"]


class Mutation:
    """Only internal names enter GraphQL text; plan values always use variables."""

    def __init__(self):
        self.variables = {}
        self.declarations = []
        self.operations = []
        self.changes = []

    def var(self, kind, value):
        name = f"v{len(self.variables)}"
        self.variables[name] = value
        self.declarations.append(f"${name}: {kind}!")
        return "$" + name

    def add(self, field):
        self.operations.append(f"op{len(self.operations)}: {field}")

    def insert(self, table, rows, conflict=""):
        if rows:
            objects = self.var(f"[{table}_insert_input!]", rows)
            self.add(f"insert_{table}(objects:{objects}{conflict}) {{affected_rows}}")

    def update(self, table, old, patch):
        changes = {k: v for k, v in patch.items() if old[k] != v}
        if not changes:
            return
        self.changes.append(
            {
                "edit": table,
                "id": old["id"],
                "before": {k: old[k] for k in changes},
                "after": changes,
            }
        )
        pk = self.var("bigint", old["id"])
        values = self.var(table + "_set_input", changes)
        self.add(f"update_{table}_by_pk(pk_columns:{{id:{pk}}},_set:{values}) {{id}}")

    def submit(self, query):
        doc = (
            "mutation Apply("
            + ",".join(self.declarations)
            + "){"
            + "\n".join(self.operations)
            + "}"
        )
        result = query(doc, self.variables)
        if len(result) != len(self.operations) or not all(result.values()):
            raise CoachError(
                "Unexpected write result. Re-read the plan before retrying."
            )
        return list(result.values())


def blocks(tx, items, existing, periods, season):
    current = {b["id"]: b for b in existing}
    seen = set()
    new = []
    for item in items:
        fields(item, {"id", "name", "period", "intention", "start_week", "end_week"})
        patch = item.copy()
        pk = patch.pop("id", None)
        if "period" in patch:
            period = patch.pop("period")
            check(
                isinstance(period, str) and period in periods,
                "Unknown period. See coach catalog.",
            )
            patch["period_id"] = periods[period]
        if pk is not None:
            check(
                pk in current
                and pk not in seen
                and current[pk]["season_id"] == season.get("id"),
                "Unknown or repeated block id for this season.",
            )
            seen.add(pk)
            updated = {**current[pk], **patch}
            bounds(updated)
            # PostgreSQL checks the exclusion constraint after each update, not at commit.
            check(
                not any(
                    overlaps(updated, other)
                    for key, other in current.items()
                    if key != pk
                ),
                "Blocks overlap. Shrink adjacent blocks before extending others.",
            )
            tx.update("training_blocks", current[pk], patch)
            current[pk] = updated
        else:
            check(
                "name" in patch and "period_id" in patch,
                "New blocks need a name and period.",
            )
            new.append(patch)
            tx.changes.append({"create": "training_blocks", "after": item})
    ordered = sorted([*current.values(), *new], key=lambda b: str(b.get("start_week")))
    for i, block in enumerate(ordered):
        bounds(block)
        check(
            season["start_week"] <= block["start_week"]
            and block["end_week"] <= season["end_week"],
            "Block outside season.",
        )
        check(not i or not overlaps(ordered[i - 1], block), "Blocks overlap.")
    if "id" in season:
        tx.insert("training_blocks", [{**b, "season_id": season["id"]} for b in new])
    else:
        tx.insert(
            "seasons",
            [{**season, **({"training_blocks": {"data": new}} if new else {})}],
        )


def weekly(tx, items, state, start, end):
    types = {r["start_week"]: r["week_type"] for r in state["training_weeks"]}
    goals = {(r["week"], r["sport"], r["metric"]): r for r in state["week_objectives"]}
    assignments, clear, targets, remove = [], [], [], []
    seen = set()
    for item in items:
        fields(
            item, {"start", "type", *(key for key, _ in METRICS.values())}, ["start"]
        )
        day = parse_date(item["start"], monday=True)
        check(
            start <= day <= end and day not in seen,
            "Repeated week or week outside season.",
        )
        seen.add(day)
        iso = week(day)
        if "type" in item and item["type"] != types.get(item["start"]):
            code = item["type"]
            check(code in (None, "B", "I", "R", "S", "T", "G"), "Invalid week type.")
            tx.changes.append(
                {
                    "week": iso,
                    "field": "type",
                    "before": types.get(item["start"]),
                    "after": code,
                }
            )
            if code is None:
                clear.append(item["start"])
            else:
                assignments.append({"start_week": item["start"], "week_type": code})
        for (sport, metric), (key, factor) in METRICS.items():
            if key not in item:
                continue
            old = goals.get((iso, sport, metric))
            check(
                not old or old["planner_managed"],
                f"{iso} {key} is managed by Calendar.",
            )
            value = item[key]
            check(
                value is None
                or (
                    type(value) in (float, int)
                    and value > 0
                    and math.isfinite(value * factor)
                ),
                f"{key} must be positive or null.",
            )
            before = float(old["target"]) / factor if old else None
            if before == value:
                continue
            tx.changes.append(
                {"week": iso, "field": key, "before": before, "after": value}
            )
            cell = {
                "week": iso,
                "sport": sport,
                "metric": metric,
                "planner_managed": True,
            }
            if value is None:
                remove.append({k: {"_eq": v} for k, v in cell.items()})
            else:
                targets.append({**cell, "target": value * factor})
    if clear:
        dates = tx.var("[date!]", clear)
        tx.add(
            f"delete_training_weeks(where:{{start_week:{{_in:{dates}}}}}) {{affected_rows}}"
        )
    if remove:
        filters = tx.var("[week_objectives_bool_exp!]", remove)
        tx.add(f"delete_week_objectives(where:{{_or:{filters}}}) {{affected_rows}}")
    tx.insert(
        "training_weeks",
        assignments,
        ",on_conflict:{constraint:training_weeks_pkey,update_columns:[week_type]}",
    )
    tx.insert(
        "week_objectives",
        targets,
        ",on_conflict:{constraint:week_objectives_planner_key,update_columns:[target]}",
    )


def validate_day(plan):
    check(
        plan.get("note") or any(plan.get(k) is not None for k in DAY_TARGETS),
        "Day plan requires a note or at least one target.",
    )
    effort = plan.get("effort")
    if effort is not None:
        check(
            type(effort) is int and 1 <= effort <= 5,
            "Perceived effort must be an integer from 1 to 5.",
        )
    duration = plan.get("duration_min")
    if duration is not None:
        check(
            type(duration) is int and 0 < duration < 2**31,
            "duration_min must be a positive integer.",
        )
    uphill = ("running", "hiking", "skiing", "cycling")
    for key in ("distance_m", "elevation_gain_m"):
        value = plan.get(key)
        if value is None:
            continue
        distance = key == "distance_m"
        check(
            plan.get("sport") in (uphill + ("swimming",) if distance else uphill),
            f"Sport does not support {key}.",
        )
        check(
            type(value) in (int, float)
            and math.isfinite(value)
            and (value > 0 if distance else value >= 0),
            f"Invalid {key}.",
        )


def daily(tx, items, state, sports, start, end):
    rows = state["day_plans"]
    existing = {r["id"]: r for r in rows}
    new = []
    for item in items:
        fields(item, DAY_FIELDS | {"id"})
        if state.get("legacy_day_plans") and (
            any(k in item for k in DAY_TARGETS)
            or ("note" in item and item["note"] is None)
        ):
            raise CoachError(
                "Apply migration 28 and reload Hasura metadata before saving day plan targets."
            )
        patch = item.copy()
        pk = patch.pop("id", None)
        old = existing.pop(pk, None)
        check(pk is None or old, "Unknown or repeated day plan id for this season.")
        result = {**(old or {}), **patch}
        check(
            start <= parse_date(result.get("date")) <= end,
            "Day plan requires a date inside the season.",
        )
        check(
            result.get("sport") is None or result["sport"] in sports,
            "Unknown sport. See coach catalog.",
        )
        validate_day(result)
        if old:
            tx.update("day_plans", old, patch)
        else:
            check(
                not any(
                    all(r.get(k) == patch.get(k) for k in DAY_FIELDS)
                    for r in [*rows, *new]
                ),
                "Duplicate day plan.",
            )
            patch["source"] = "coach"
            tx.changes.append({"create": "day_plans", "after": patch})
            new.append(patch)
    tx.insert("day_plans", new)


def standalone_days(items, query):
    check(
        isinstance(items, list) and items, "Provide a nonempty days array or a season."
    )
    dates = set()
    for item in items:
        fields(item, DAY_FIELDS, ["date"])
        dates.add(parse_date(item["date"]))
    state = query(DAY_STATE, {"dates": sorted(d.isoformat() for d in dates)})
    sports = [r["value"] for r in state["sports"]]
    tx = Mutation()
    daily(tx, items, state, sports, min(dates), max(dates))
    return tx, state


def apply_plan(path, confirm, query, endpoint):
    try:
        doc = json.loads(Path(path).read_text(), object_pairs_hook=unique_fields)
    except (OSError, ValueError):
        raise CoachError("Cannot read plan JSON.") from None
    if isinstance(doc, dict) and "season" not in doc:
        fields(doc, {"days"}, ["days"])
        tx, state = standalone_days(doc["days"], query)
        return review(tx, confirm, query, [endpoint, doc, state])
    fields(doc, {"season", "blocks", "weeks", "days"}, ["season"])
    for key in ("blocks", "weeks", "days"):
        check(isinstance(doc.get(key, []), list), f"{key} must be an array.")
    season = doc["season"]
    fields(season, {"id", "name", "start_week", "end_week"})
    catalog = query(CATALOG, {})
    sports = [r["value"] for r in catalog["sports"]]
    check("mobility" in sports, "Planner writes require migrations 21 and 22.")
    tx = Mutation()
    if "id" in season:
        fields(season, {"id", "name"})
        old = next((r for r in catalog["seasons"] if r["id"] == season["id"]), None)
        if old is None:
            raise CoachError("Unknown season id.")
        tx.update("seasons", old, season)
        season = {**old, **season}
    else:
        check("name" in season, "New seasons need a name.")
        tx.changes.append({"create": "seasons", "after": season})
    start, last = bounds(season)
    check(
        not any(
            r["id"] != season.get("id") and overlaps(season, r)
            for r in catalog["seasons"]
        ),
        "Season overlaps another season.",
    )
    end = last + timedelta(days=6)
    weeks = [
        week(start + timedelta(weeks=i)) for i in range((last - start).days // 7 + 1)
    ]
    state = query(
        STATE, {"start": start.isoformat(), "end": end.isoformat(), "weeks": weeks}
    )
    periods = {r["name"]: r["id"] for r in catalog["training_periods"]}
    blocks(tx, doc.get("blocks", []), state["training_blocks"], periods, season)
    weekly(tx, doc.get("weeks", []), state, start, last)
    daily(tx, doc.get("days", []), state, sports, start, end)
    return review(tx, confirm, query, [endpoint, doc, catalog, state])


def review(tx, confirm, query, context):
    # Bind approval to the destination and current DB state, not just the input path.
    snapshot = json.dumps(context, sort_keys=True).encode()
    token = hashlib.sha256(snapshot).hexdigest()[:20]
    if confirm is None:
        return {
            "dry_run": True,
            "changes": tx.changes,
            "confirm": token if tx.operations else None,
        }
    check(
        confirm == token and tx.operations, "Plan or database changed. Preview again."
    )
    return {"dry_run": False, "changes": tx.changes, "results": tx.submit(query)}
