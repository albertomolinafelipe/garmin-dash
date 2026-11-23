import type { ReactNode } from "react";

import { dayKey } from "@/lib/format";
import {
	entryTooltip,
	journalIcon,
	kindOf,
	SEVERITY_MAX,
} from "@/lib/journal";
import { cn } from "@/lib/utils";
import { entryEndKey, type JournalEntry, type JournalKind } from "./model";

// Severity as filled pips, so a bad week reads at a glance without taking the
// room a number and label would. Hidden on narrow cells, where the chip is
// already down to just its icon.
function SeverityPips({ value, color }: { value: number; color: string }) {
	return (
		<span
			className="hidden shrink-0 items-center gap-px md:inline-flex"
			aria-hidden="true"
		>
			{Array.from({ length: SEVERITY_MAX }, (_, i) => (
				<span
					key={i}
					className="size-1 rounded-full"
					style={{
						backgroundColor: i < value ? color : "currentColor",
						opacity: i < value ? 0.9 : 0.2,
					}}
				/>
			))}
		</span>
	);
}

// Where this day sits within an entry's range. A one-day entry is "single";
// a longer one has a chip on its "start" and "end" days joined by a band on
// the "middle" days between them.
type SpanPosition = "single" | "start" | "middle" | "end";

const tint = (color: string) =>
	`color-mix(in oklab, ${color} 16%, transparent)`;

function JournalChip({
	entry,
	kind,
	color,
	position,
	past,
	dayLabel,
	onEdit,
}: {
	entry: JournalEntry;
	kind: JournalKind;
	color: string;
	position: "single" | "start" | "end";
	past: boolean;
	dayLabel?: ReactNode;
	onEdit: (entry: JournalEntry) => void;
}) {
	const Icon = journalIcon(kind.icon);
	return (
		<button
			type="button"
			onClick={() => onEdit(entry)}
			title={entryTooltip(entry, kind)}
			aria-label={`${kind.label}: ${entry.title}`}
			className={cn(
				"flex h-6 w-auto min-w-0 items-center gap-1.5 rounded-md px-1.5 text-left leading-tight transition-opacity hover:opacity-80",
				position !== "end" && "border-l-2",
				// The open side of an endpoint chip runs to the cell edge, square,
				// so it meets the band on the neighbouring day.
				position === "start" && "-mr-1 rounded-r-none",
				position === "end" &&
					"-ml-1 flex-row-reverse rounded-l-none border-r-2 text-right",
				past && "text-foreground/50",
			)}
			style={{ borderColor: color, backgroundColor: tint(color) }}
		>
			<Icon size={13} className="shrink-0" style={{ color }} />
			<span className="hidden min-w-0 flex-1 truncate text-xs font-medium md:inline">
				{entry.title}
			</span>
			{entry.severity ? (
				<SeverityPips value={entry.severity} color={color} />
			) : null}
			{dayLabel ? (
				// The end chip is laid out reversed, so `order-first` is what keeps
				// the day number on the right there too.
				<span
					className={cn(
						"shrink-0",
						position === "end" ? "order-first mr-auto" : "ml-auto",
					)}
				>
					{dayLabel}
				</span>
			) : null}
		</button>
	);
}

// A day strictly inside a multi-day entry: a full-height bar in the chip's
// tint, bleeding through the cell's padding so it joins the chips on the
// entry's first and last day and the whole span reads as one chip. It keeps
// the chip's height so the entry stays on the same row across the span, and is
// still a button with the same tooltip, so the entry can be opened from any
// day it covers.
function JournalSpanBand({
	entry,
	kind,
	color,
	dayLabel,
	onEdit,
}: {
	entry: JournalEntry;
	kind: JournalKind;
	color: string;
	dayLabel?: ReactNode;
	onEdit: (entry: JournalEntry) => void;
}) {
	return (
		<button
			type="button"
			onClick={() => onEdit(entry)}
			title={entryTooltip(entry, kind)}
			aria-label={`${kind.label}: ${entry.title}`}
			className="-mx-1 flex h-6 items-center justify-end px-2 transition-opacity hover:opacity-80"
			style={{ backgroundColor: tint(color) }}
		>
			{dayLabel}
		</button>
	);
}

function spanPosition(entry: JournalEntry, key: string): SpanPosition {
	const endKey = entryEndKey(entry);
	if (entry.start_date === endKey) return "single";
	if (key === entry.start_date) return "start";
	if (key === endKey) return "end";
	return "middle";
}

// Journal entries covering this day, drawn above the day's activities so they
// read as context for what follows. A multi-day entry gets its chip on its
// first and last day and a connecting band on the days in between. Entries
// that ended before today are drawn faded so current context stands out.
// Rendering per day rather than as one spanning bar survives week wrapping and
// month boundaries for free -- a spanning bar would have to be re-clipped at
// each.
//
// `dayLabel`, when given, is drawn inside the first entry's chip or band, so
// the month grid can put the day number on the same row as the first entry
// instead of spending a row on it.
export function DayJournal({
	day,
	byDay,
	kinds,
	dayLabel,
	onEdit,
}: {
	day: Date;
	byDay: Map<string, JournalEntry[]>;
	kinds: JournalKind[] | undefined;
	dayLabel?: ReactNode;
	onEdit: (entry: JournalEntry) => void;
}) {
	const key = dayKey(day);
	const todayKey = dayKey(new Date());
	const entries = byDay.get(key) ?? [];
	if (entries.length === 0) return null;

	// Stable order across the days of a span: by kind, then by start date, so a
	// chip doesn't jump rows as other entries begin and end around it.
	const rank = (value: string) => {
		const i = kinds?.findIndex((k) => k.value === value) ?? -1;
		return i < 0 ? Number.MAX_SAFE_INTEGER : i;
	};
	const ordered = [...entries].sort(
		(a, b) =>
			rank(a.kind) - rank(b.kind) ||
			a.start_date.localeCompare(b.start_date) ||
			String(a.id).localeCompare(String(b.id)),
	);

	return (
		<div className="flex flex-col gap-0.5 pb-1">
			{ordered.map((entry, i) => {
				const label = i === 0 ? dayLabel : undefined;
				const kind = kindOf(kinds, entry.kind);
				const past = entry.end_date !== null && entry.end_date < todayKey;
				// Past entries keep their kind's colour, faded, rather than going
				// translucent as a whole, so a day number drawn inside stays legible.
				const color = past
					? `color-mix(in oklab, ${kind.color} 45%, transparent)`
					: kind.color;
				const position = spanPosition(entry, key);
				return position === "middle" ? (
					<JournalSpanBand
						key={String(entry.id)}
						entry={entry}
						kind={kind}
						color={color}
						dayLabel={label}
						onEdit={onEdit}
					/>
				) : (
					<JournalChip
						key={String(entry.id)}
						entry={entry}
						kind={kind}
						color={color}
						position={position}
						past={past}
						dayLabel={label}
						onEdit={onEdit}
					/>
				);
			})}
		</div>
	);
}
