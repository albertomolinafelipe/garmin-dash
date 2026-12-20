// The activity page's summary card: identity (subtype glyph, name, date,
// badges) on the left, every headline number in an even grid on the right.
import type { ReactNode } from "react";
import { Clock3, Flame, Gauge, Heart, Mountain, Route } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
	categoryColor,
	categoryIcon,
	categoryOf,
	effectiveSubtype,
	iconifyIcon,
	MountainActivityIcon,
	needsAnnotation,
} from "@/lib/activity-types";
import { fmtDate, fmtDistance } from "@/lib/format";
import { gapRatio } from "@/lib/gap";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { type ActivityDetail, num, type RaceRef, raceForStartTime } from "@/lib/queries";
import { cn } from "@/lib/utils";

// A glyph per subtype, so a trail run and a treadmill run read differently at
// a glance. Climbing's are placeholders until that category gets its own pass.
const SUBTYPE_ICON: Record<string, ReturnType<typeof iconifyIcon>> = {
	road: iconifyIcon("tabler:road"),
	treadmill: iconifyIcon("tabler:treadmill"),
	trail: iconifyIcon("tabler:trees"),
	mountain: MountainActivityIcon,
	boulder: iconifyIcon("game-icons:stone-pile"),
	route: iconifyIcon("game-icons:mountain-climbing"),
};

function clock(seconds: number): string {
	const total = Math.round(seconds);
	const h = Math.floor(total / 3600);
	const m = Math.floor((total % 3600) / 60);
	const s = total % 60;
	return `${h ? `${h}:` : ""}${h ? String(m).padStart(2, "0") : m}:${String(s).padStart(2, "0")}`;
}

function pace(speed: number): string {
	const seconds = Math.round(1000 / speed);
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

interface Stat {
	label: string;
	icon: typeof Route;
	value: string;
	unit?: string;
	sub?: string | null;
}

function summary(activity: ActivityDetail, racesByDay: Map<string, RaceRef[]>) {
	const category = categoryOf(activity.activity_type, activity.subtype);
	const subtype = effectiveSubtype(activity.activity_type, activity.subtype);
	const speed = num(activity.avg_speed_mps);
	const ratio = gapRatio(activity);
	const main = [
		num(activity.distance_m) && {
			label: "Distance",
			icon: Route,
			value: fmtDistance(num(activity.distance_m)).replace(" km", ""),
			unit: fmtDistance(num(activity.distance_m)).endsWith("km") ? "km" : undefined,
		},
		num(activity.duration_s) && {
			label: "Time",
			icon: Clock3,
			value: clock(num(activity.duration_s)),
		},
		speed && {
			label: "Pace",
			icon: Gauge,
			value: pace(speed),
			unit: "/km",
			sub: ratio != null ? `GAP ${pace(speed * ratio)}` : null,
		},
	].filter(Boolean) as Stat[];
	const extra = [
		activity.avg_hr && {
			label: "Heart rate",
			icon: Heart,
			value: String(activity.avg_hr),
			unit: "bpm",
			sub: activity.max_hr ? `${activity.max_hr} max` : null,
		},
		num(activity.elevation_gain_m) && {
			label: "Climb",
			icon: Mountain,
			value: String(Math.round(num(activity.elevation_gain_m))),
			unit: "m",
		},
		activity.calories && {
			label: "Energy",
			icon: Flame,
			value: String(activity.calories),
			unit: "kcal",
		},
	].filter(Boolean) as Stat[];
	return {
		category,
		subtype,
		color: categoryColor[category],
		Icon: categoryIcon[category],
		SubIcon: (subtype && SUBTYPE_ICON[subtype]) || categoryIcon[category],
		race: raceForStartTime(racesByDay, activity.start_time),
		needs: needsAnnotation(activity),
		main,
		extra,
	};
}

type Summary = ReturnType<typeof summary>;

function Badges({ s }: { s: Summary }) {
	return (
		<>
			{s.race && (
				<Badge variant="outline" className="text-race border-race gap-1 text-sm">
					<RaceIcon className="size-4" />
					{s.race.name}
				</Badge>
			)}
			{s.needs && (
				<Badge variant="secondary" className="text-sm">
					needs annotation
				</Badge>
			)}
		</>
	);
}

// Subtype as a tinted pill with its own glyph.
function SubtypePill({ s }: { s: Summary }) {
	if (!s.subtype) return null;
	return (
		<span
			className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium capitalize"
			style={{ backgroundColor: `${s.color}22`, color: s.color }}
		>
			<s.SubIcon size={16} />
			{s.subtype}
		</span>
	);
}

function Meta({ s, date }: { s: Summary; date: string }) {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<span className="text-muted-foreground text-base">{date}</span>
			<SubtypePill s={s} />
			<Badges s={s} />
		</div>
	);
}

function StatValue({ stat, size }: { stat: Stat; size: "xl" | "lg" | "md" }) {
	const text = { xl: "text-4xl", lg: "text-3xl", md: "text-xl" }[size];
	return (
		<span className="flex items-baseline gap-1">
			<span className={cn(text, "leading-none font-semibold tabular-nums")}>
				{stat.value}
			</span>
			{stat.unit && <span className="text-muted-foreground text-sm">{stat.unit}</span>}
		</span>
	);
}

export function SummaryStat({ stat, color }: { stat: Stat; color: string }) {
	return (
		// Unlabelled on screen: the icon and unit say what each number is.
		// The label stays as a hover title and for screen readers.
		<div className="flex items-center gap-3" title={stat.label}>
			<stat.icon className="size-5 shrink-0" style={{ color }} />
			<div className="min-w-0">
				<span className="sr-only">{stat.label}</span>
				<div className="flex flex-wrap items-baseline gap-x-2">
					<StatValue stat={stat} size="md" />
					{stat.sub && (
						<span className="text-muted-foreground text-sm whitespace-nowrap tabular-nums">
							{stat.sub}
						</span>
					)}
				</div>
			</div>
		</div>
	);
}

interface VariantProps {
	s: Summary;
	name: ReactNode;
	date: string;
}

// Every number at one size, each with a coloured icon: nothing is ranked
// above anything else.
function SummaryLayout({ s, name, date }: VariantProps) {
	const stats = [...s.main, ...s.extra];
	return (
		<Card className="h-full flex-row items-center gap-0 py-0">
			<div className="flex w-2/5 min-w-0 items-center gap-6 px-6 py-6">
				<s.SubIcon size={44} className="shrink-0" style={{ color: s.color }} />
				<div className="min-w-0 flex-1 space-y-2">
					{name}
					<Meta s={s} date={date} />
				</div>
			</div>
			{/* Columns as wide as their contents, spread across the panel with
			    equal padding on both sides, so the divider-to-text gap matches the
			    space after the last. Each column stays left-aligned. */}
			<div className="grid w-3/5 grid-cols-[repeat(3,max-content)] content-evenly justify-between gap-x-6 gap-y-4 self-stretch border-l px-16 py-6">
				{stats.map((stat) => (
					<SummaryStat key={stat.label} stat={stat} color={s.color} />
				))}
			</div>
		</Card>
	);
}

export function ActivitySummary({
	activity,
	racesByDay,
	name,
}: {
	activity: ActivityDetail;
	racesByDay: Map<string, RaceRef[]>;
	// The editable name field, owned by the page.
	name: ReactNode;
}) {
	return (
		<SummaryLayout
			s={summary(activity, racesByDay)}
			name={name}
			date={fmtDate(activity.start_time)}
		/>
	);
}
