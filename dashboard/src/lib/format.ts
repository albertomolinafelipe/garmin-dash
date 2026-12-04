// Small formatting helpers shared across pages.

// Every date in the app is day-first (03/12/2026, 3 Dec), whatever locale the
// browser reports. Pass this to every toLocale*String call: leaving the locale
// undefined falls back to the browser, which can give US month-first dates.
export const LOCALE = "en-GB";

export function fmtDuration(seconds: number | null): string {
	if (!seconds) return "—";
	const h = Math.floor(seconds / 3600);
	const m = Math.floor((seconds % 3600) / 60);
	const s = Math.floor(seconds % 60);
	if (h > 0) return `${h}h ${m}m`;
	if (m > 0) return `${m}m ${s}s`;
	return `${s}s`;
}

export function fmtDistance(meters: number | null): string {
	if (!meters) return "—";
	return meters >= 1000
		? `${(meters / 1000).toFixed(2)} km`
		: `${Math.round(meters)} m`;
}

export function fmtDate(iso: string | null): string {
	if (!iso) return "—";
	const d = new Date(iso);
	return Number.isNaN(d.getTime()) ? iso : d.toLocaleString(LOCALE, { hourCycle: "h23" });
}

export function fmtDay(iso: string | null): string {
	if (!iso) return "—";
	const d = new Date(iso);
	return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(LOCALE);
}

// Local YYYY-MM-DD key for a Date (matches the local date in a start_time string,
// avoiding the UTC drift you'd get from toISOString()).
export function dayKey(d: Date): string {
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${y}-${m}-${day}`;
}
