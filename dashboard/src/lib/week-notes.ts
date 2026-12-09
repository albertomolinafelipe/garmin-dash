import { isoWeekStart, toIsoWeek, weeksInRange } from "@/lib/plans";

// Week notes became required from this Monday on. Earlier weeks are never
// flagged, like ANNOTATED_CUTOFF for activities.
export const WEEK_NOTE_CUTOFF = "2026-11-30";

function cutoffWeek(): string {
	const [y, m, d] = WEEK_NOTE_CUTOFF.split("-").map(Number);
	return toIsoWeek(new Date(y, m - 1, d));
}

// Weeks from the cutoff through the ongoing one (a week asks for its note from
// its Monday) that have no note, newest first.
export function weeksMissingNote(
	notes: Map<string, string>,
	today = new Date(),
): string[] {
	return weeksInRange(cutoffWeek(), toIsoWeek(today))
		.filter((week) => !notes.get(week))
		.reverse();
}

// '2026-W09' -> 'Week 9'.
export function weekLabel(week: string): string {
	return `Week ${Number(week.slice(6))}`;
}

// Calendar URL that opens on the week's month with its note dialog open.
export function weekNoteHref(week: string): string {
	const monday = isoWeekStart(week);
	const month = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}`;
	return `/calendar?month=${month}&note=${week}`;
}
