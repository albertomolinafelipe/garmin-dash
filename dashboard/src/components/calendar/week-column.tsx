import { useNavigate } from "react-router-dom";
import { Plus, WeekNoteIcon } from "@/theme/icons";
import type { ReactNode } from "react";

import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
	type Category,
	CATEGORY_ORDER,
	categoryColor,
	categoryIcon,
} from "@/lib/activity-types";
import {
	currentIsoWeek,
	type Metric,
	METRIC_META,
	sportIcon,
} from "@/lib/plans";
import type { CalendarActivity } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { weekLabel } from "@/lib/week-notes";
import { objectiveActual, type WeekObjective, type WeekTotals } from "./model";

export function TotalRow({
	category,
	value,
	zero,
}: {
	category: Category;
	value: string;
	zero: boolean;
}) {
	const Icon = categoryIcon[category];
	return (
		<div className="flex items-center gap-1.5">
			<Icon
				size={12}
				className="shrink-0"
				style={{ color: categoryColor[category] }}
			/>
			<span
				className={cn(
					"text-xs font-semibold",
					zero && "text-muted-foreground font-normal",
				)}
			>
				{value}
			</span>
		</div>
	);
}

// Run/climb/strength totals for one week, matching the calendar's totals column.
export function WeekTotalsBlock({ totals }: { totals?: WeekTotals }) {
	return (
		<div className="flex flex-col gap-1">
			<div className="flex items-start gap-1.5">
				<categoryIcon.running
					size={12}
					className="mt-0.5 shrink-0"
					style={{ color: categoryColor.running }}
				/>
				<div className="leading-tight">
					<div
						className={cn(
							"text-xs font-semibold",
							!totals?.runKm && "text-muted-foreground font-normal",
						)}
					>
						{(totals?.runKm ?? 0).toFixed(1)} km
					</div>
					<div className="text-muted-foreground text-[11px]">
						{(totals?.runH ?? 0).toFixed(1)} h · {Math.round(totals?.runVert ?? 0)} m
					</div>
				</div>
			</div>
			<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
				<TotalRow
					category="climbing"
					value={`${(totals?.climbH ?? 0).toFixed(1)} h`}
					zero={!totals?.climbH}
				/>
				<TotalRow
					category="strength"
					value={`${(totals?.weightsH ?? 0).toFixed(1)} h`}
					zero={!totals?.weightsH}
				/>
				{totals?.mobilityH ? (
					<TotalRow
						category="mobility"
						value={`${Math.round(totals.mobilityH * 60)} min`}
						zero={false}
					/>
				) : null}
			</div>
		</div>
	);
}

// Two-segment bar: the sport-coloured part is progress towards the target, the
// `--plan` part is the overshoot beyond it.
export function ObjectiveBar({
	sport,
	metric,
	target,
	actual,
}: {
	sport: string | null;
	metric: string;
	target: number;
	actual: number;
}) {
	const scale = Math.max(target, actual);
	const targetFill = scale > 0 ? (Math.min(actual, target) / scale) * 100 : 0;
	const extraFill =
		actual > target && scale > 0 ? ((actual - target) / scale) * 100 : 0;
	return (
		<div
			role="progressbar"
			aria-label={`${sport ?? "All sports"} ${metric} progress`}
			aria-valuemin={0}
			aria-valuenow={actual}
			aria-valuemax={scale}
			className="bg-primary/20 flex h-1.5 min-w-0 flex-1 overflow-hidden rounded-full"
		>
			<div
				className="h-full transition-[width]"
				// The sport's own color, not the saturated plan variant (sportColor),
				// so the bar matches the sport's icon and activities.
				style={{
					width: `${targetFill}%`,
					backgroundColor:
						(sport && categoryColor[sport as Category]) || "var(--plan)",
				}}
			/>
			{extraFill > 0 ? (
				<div
					className="h-full bg-[var(--plan)] transition-[width]"
					style={{ width: `${extraFill}%` }}
				/>
			) : null}
		</div>
	);
}

const sportRank = (sport: string | null) =>
	sport ? CATEGORY_ORDER.indexOf(sport as Category) : -1;

// The week's objectives, each a progress bar against real activity totals.
// Objectives stack upward from the add button, which stays pinned at the bottom.
export function WeekObjectives({
	objectives,
	activities,
	onAdd,
	onEdit,
}: {
	objectives: WeekObjective[];
	activities: CalendarActivity[];
	onAdd: () => void;
	onEdit: (objective: WeekObjective) => void;
}) {
	const navigate = useNavigate();
	const ordered = [...objectives].sort(
		(a, b) => sportRank(a.sport) - sportRank(b.sport),
	);
	return (
		<div className="mt-auto flex flex-col gap-0.5 pt-1.5">
			{ordered.map((o) => {
				const meta = METRIC_META[o.metric as Metric];
				const target = Number(o.target);
				const actual = objectiveActual(activities, o.metric, o.sport);
				const SportIcon = sportIcon(o.sport);
				const MetricIcon = meta?.icon;
				return (
					<button
						key={String(o.id)}
						type="button"
						title={o.planner_managed ? "Edit in Planner" : undefined}
						onClick={() =>
							o.planner_managed
								? navigate("/planner?mode=saved&week=" + o.week)
								: onEdit(o)
						}
						className="hover:bg-accent/60 flex items-center gap-1.5 rounded px-0.5 py-0.5 transition-colors"
					>
						<ObjectiveBar
							sport={o.sport}
							metric={o.metric}
							target={target}
							actual={actual}
						/>
						<span className="text-muted-foreground flex w-24 shrink-0 items-center gap-1 text-xs tabular-nums">
							<SportIcon size={13} className="shrink-0" />
							{MetricIcon ? <MetricIcon size={13} className="shrink-0" /> : null}
							<span className="truncate">{meta ? meta.format(target) : ""}</span>
						</span>
					</button>
				);
			})}
			<button
				type="button"
				onClick={onAdd}
				aria-label="Add objective"
				className="bg-muted-foreground/10 text-muted-foreground hover:bg-muted-foreground/20 hover:text-foreground flex w-full items-center justify-center rounded py-1 transition-colors"
			>
				<Plus size={14} />
			</button>
		</div>
	);
}

// Characters of a note shown inline in a week title; the rest is on hover.
const NOTE_PREVIEW_CHARS = 60;

// Full note in a hover card; clicking the trigger opens the note dialog.
function NoteHover({
	note,
	children,
}: {
	note: string;
	children: ReactNode;
}) {
	return (
		<HoverCard openDelay={150} closeDelay={50}>
			<HoverCardTrigger asChild>{children}</HoverCardTrigger>
			<HoverCardContent
				side="left"
				align="start"
				className="w-64 p-3 text-sm break-words whitespace-pre-wrap"
			>
				{note}
			</HoverCardContent>
		</HoverCard>
	);
}

// "Week 49 · Recovery week, low intensity" heading shown above a single-week
// panel. The note is cut to NOTE_PREVIEW_CHARS (and the available width);
// hover shows it all, click edits it.
export function WeekNoteTitle({
	week,
	note,
	onOpen,
}: {
	week: string;
	note?: string;
	onOpen: () => void;
}) {
	const text = note?.trim() ?? "";
	const preview =
		text.length > NOTE_PREVIEW_CHARS
			? `${text.slice(0, NOTE_PREVIEW_CHARS).trimEnd()}…`
			: text;
	const title = (
		<button
			type="button"
			onClick={onOpen}
			className="text-muted-foreground hover:text-foreground block max-w-full min-w-0 cursor-pointer truncate px-1 text-left text-sm transition-colors"
		>
			<span className="text-foreground font-medium">{weekLabel(week)}</span>
			{preview ? ` · ${preview}` : null}
		</button>
	);
	return text ? <NoteHover note={text}>{title}</NoteHover> : title;
}

// Info icon in the top-right corner of a week's totals cell; hovering shows
// the note, clicking edits it. The button is padded well beyond the icon so the
// hover target is easy to hit. The ongoing week's icon uses the primary color.
// Missing notes are flagged in the sidebar only.
export function WeekNotePreview({
	week,
	note,
	onOpen,
}: {
	week: string;
	note?: string;
	onOpen: () => void;
}) {
	if (!note) return null;
	const current = week === currentIsoWeek();
	return (
		<NoteHover note={note.trim()}>
			<button
				type="button"
				aria-label={`Week note for ${week}`}
				onClick={onOpen}
				className={cn(
					"absolute top-0 right-0 flex size-10 cursor-pointer items-start justify-end p-1.5 transition-colors",
					current
						? "text-primary"
						: "text-muted-foreground hover:text-foreground",
				)}
			>
				<WeekNoteIcon size={15} />
			</button>
		</NoteHover>
	);
}
