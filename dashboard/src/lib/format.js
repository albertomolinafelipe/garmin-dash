// Small formatting helpers shared across pages.
export function fmtDuration(seconds) {
    if (!seconds)
        return "—";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0)
        return `${h}h ${m}m`;
    if (m > 0)
        return `${m}m ${s}s`;
    return `${s}s`;
}
export function fmtDistance(meters) {
    if (!meters)
        return "—";
    return meters >= 1000
        ? `${(meters / 1000).toFixed(2)} km`
        : `${Math.round(meters)} m`;
}
export function fmtDate(iso) {
    if (!iso)
        return "—";
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleString(undefined, { hourCycle: "h23" });
}
export function fmtDay(iso) {
    if (!iso)
        return "—";
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString();
}
// Local YYYY-MM-DD key for a Date (matches the local date in a start_time string,
// avoiding the UTC drift you'd get from toISOString()).
export function dayKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}
