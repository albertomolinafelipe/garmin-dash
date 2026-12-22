import type { Week, WeekType } from "./model";

export function WeekMix({
	weeks,
	edits,
	separator = "-",
}: {
	weeks: Week[];
	separator?: string;
	edits?: Record<string, WeekType | "">;
}) {
	const sequence = weeks.map((week) => (edits?.[week.key] ?? week.type) || "·");
	return (
		<p className="font-mono text-sm font-medium">{sequence.join(separator)}</p>
	);
}
