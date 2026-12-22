"""Sport and FIT summaries shared by coach reads. No network or database access."""

from bisect import bisect_right
from itertools import pairwise

SPORTS = (
    "running",
    "climbing",
    "strength",
    "mobility",
    "skiing",
    "hiking",
    "cycling",
    "swimming",
    "other",
)
DEFAULT_BANDS = (120, 140, 160, 170)


def category(row):
    # Match dashboard/src/lib/activity-types.ts, including subtype overrides.
    raw = (row["activity_type"] or "").lower()
    if row["subtype"] in ("boulder", "route", "board", "mix") or raw in (
        "rock_climbing",
        "bouldering",
        "indoor_climbing",
        "climbing",
    ):
        return "climbing"
    if raw in ("mobility", "yoga"):
        return "mobility"
    for key, sport in [
        ("running", "running"),
        ("swimming", "swimming"),
        ("cycling", "cycling"),
        ("biking", "cycling"),
        ("ski", "skiing"),
    ]:
        if key in raw:
            return sport
    if raw in ("hiking", "walking", "mountaineering"):
        return "hiking"
    return "strength" if "strength" in raw else "other"


def record_session(entry, row):
    sport = category(row)
    totals = entry["by_sport"].setdefault(
        sport, {"sessions": 0, "minutes": 0.0, "distance_km": None, "elevation_m": None}
    )
    entry["sessions"] += 1
    totals["sessions"] += 1
    minutes = float(row["duration_s"] or 0) / 60
    totals["minutes"] += minutes
    for source, target, divisor in [
        ("distance_m", "distance_km", 1000),
        ("elevation_gain_m", "elevation_m", 1),
    ]:
        if row[source] is not None:
            totals[target] = (totals[target] or 0) + float(row[source]) / divisor
    # Keep the original planner-compatible summary. Never add by_sport to actual.
    actual = entry["actual"]
    key = f"{sport}_min"
    actual[key if key in actual else "other_min"] += minutes
    if sport == "running":
        actual["distance_km"] += float(row["distance_m"] or 0) / 1000
        actual["elevation_m"] += float(row["elevation_gain_m"] or 0)


def zones(samples, bands):
    # Each reading describes the interval until the next sample in its session.
    seconds = [0] * (len(bands) + 1)
    skipped = 0
    for a, b in pairwise(samples):
        dt = b["elapsed_s"] - a["elapsed_s"]
        if dt <= 0:
            continue
        if dt > 60 or (a["hr"] or 0) <= 0:
            skipped += dt
        else:
            seconds[bisect_right(bands, a["hr"])] += dt
    return {
        "boundaries_bpm": bands,
        "seconds": seconds,
        "valid_s": sum(seconds),
        "excluded_s": skipped,
    }


def splits(samples, width_m):
    """Interpolate elapsed time at distance boundaries. No assumption of continuous movement."""
    points = [s for s in samples if s["distance_m"] is not None]
    if len(points) < 2:
        return {"unavailable": "insufficient distance samples"}
    first = points[0]
    start = first["elapsed_s"]
    origin = float(first["distance_m"])
    previous = origin
    result = []
    for a, b in pairwise(points):
        lo, hi = float(a["distance_m"]), float(b["distance_m"])
        if hi < lo or hi - origin > 2000 * width_m:
            return {"unavailable": "distance reset or excessive split count"}
        while hi >= previous + width_m:
            previous += width_m
            t = a["elapsed_s"] + (b["elapsed_s"] - a["elapsed_s"]) * (previous - lo) / (
                hi - lo
            )
            result.append({"distance_m": width_m, "elapsed_s": round(t - start, 2)})
            start = t
    last = points[-1]
    tail = float(last["distance_m"]) - previous
    if tail > 0:
        result.append(
            {
                "distance_m": round(tail, 2),
                "elapsed_s": round(last["elapsed_s"] - start, 2),
            }
        )
    if not result:
        return {"unavailable": "no distance gain"}
    return {"start_distance_m": origin, "width_m": width_m, "intervals": result}
