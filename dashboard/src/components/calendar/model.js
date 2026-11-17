import { categoryOf, effectiveSubtype } from "@/lib/activity-types";
import { dayKey, fmtDistance, fmtDuration } from "@/lib/format";
import { num } from "@/lib/queries";
export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// Subtype plus the headline numbers, e.g. "Trail · 12.4 km · 1h 20m". Lives here
// rather than next to DayEvent so the hover preview can reuse it without the
// two modules importing each other.
export function eventInfo(a) {
    const parts = [];
    const sub = effectiveSubtype(a.activity_type, a.subtype);
    if (sub)
        parts.push(cap(sub));
    if (num(a.distance_m))
        parts.push(fmtDistance(num(a.distance_m)));
    if (num(a.duration_s))
        parts.push(fmtDuration(num(a.duration_s)));
    return parts.join(" · ");
}
export function startOfWeek(d) {
    const x = new Date(d);
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    x.setHours(0, 0, 0, 0);
    return x;
}
export function addDays(d, n) {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
}
// Group rows into a lookup keyed by one of their own fields, so per-day and
// per-week rendering is O(1) instead of a filter per cell.
function groupBy(rows, key) {
    const map = new Map();
    for (const row of rows) {
        const k = key(row);
        (map.get(k) ?? map.set(k, []).get(k))?.push(row);
    }
    return map;
}
export const indexDayPlans = (plans) => groupBy(plans, (p) => p.date);
export const indexObjectives = (objectives) => groupBy(objectives, (o) => o.week);
export const indexRaces = (races) => groupBy(races, (r) => r.date);
export function indexWeekNotes(notes) {
    return new Map(notes.map((n) => [n.week, n.note]));
}
// 'YYYY-MM-DD' -> local midnight. Built from parts rather than new Date(key),
// which the spec parses as UTC and so lands on the previous day west of
// Greenwich -- the same drift dayKey() exists to avoid.
function parseDayKey(key) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
    if (!m)
        return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}
// Ceiling on the days one entry may paint. A years-long open injury would
// otherwise add a bucket per day for every day since it started.
const MAX_ENTRY_DAYS = 400;
// Expand every entry's date range into one bucket per covered day, so a day
// cell looks journal entries up the same O(1) way it looks up plans and races.
//
// An entry with no end_date is still running, and covers from its start up to
// today -- not indefinitely into the future, which would paint every month you
// ever scroll forward to. A future-dated entry with no end covers its start day
// alone until that day arrives.
export function indexJournalEntries(entries, today = new Date()) {
    const map = new Map();
    const todayKey = dayKey(today);
    for (const entry of entries) {
        const start = parseDayKey(entry.start_date);
        if (!start)
            continue;
        const endKey = entry.end_date ??
            (entry.start_date > todayKey ? entry.start_date : todayKey);
        // An end that is unparseable or before the start still shows the entry on
        // its start day. journal_entries_date_order rules this out in the DB, but
        // silently dropping a row here would be the worst way to find that out.
        const parsedEnd = parseDayKey(endKey);
        const end = parsedEnd && parsedEnd >= start ? parsedEnd : start;
        let cursor = start;
        for (let i = 0; i < MAX_ENTRY_DAYS && cursor <= end; i++) {
            const key = dayKey(cursor);
            (map.get(key) ?? map.set(key, []).get(key))?.push(entry);
            cursor = addDays(cursor, 1);
        }
    }
    return map;
}
export function computeWeekTotals(acts) {
    const map = new Map();
    for (const a of acts) {
        if (!a.start_time)
            continue;
        const key = dayKey(startOfWeek(new Date(a.start_time)));
        let t = map.get(key);
        if (!t) {
            t = { runKm: 0, runVert: 0, runH: 0, climbH: 0, weightsH: 0 };
            map.set(key, t);
        }
        const hours = num(a.duration_s) / 3600;
        const category = categoryOf(a.activity_type, a.subtype);
        if (category === "running") {
            t.runKm += num(a.distance_m) / 1000;
            t.runVert += num(a.elevation_gain_m);
            t.runH += hours;
        }
        else if (category === "climbing") {
            t.climbH += hours;
        }
        else if (category === "strength") {
            t.weightsH += hours;
        }
    }
    return map;
}
// Actual total for one objective's metric, restricted to its sport when set.
export function objectiveActual(acts, metric, sport) {
    let total = 0;
    for (const a of acts) {
        if (sport && categoryOf(a.activity_type, a.subtype) !== sport)
            continue;
        if (metric === "sessions")
            total += 1;
        else if (metric === "distance")
            total += num(a.distance_m);
        else if (metric === "elevation")
            total += num(a.elevation_gain_m);
        else if (metric === "duration")
            total += num(a.duration_s);
    }
    return total;
}
