import { CoachIcon, DragIcon } from "@/theme/icons";
import { type Category, CATEGORY_ORDER } from "@/lib/activity-types";
import { dayKey } from "@/lib/format";
import { sportIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { dayPlanDragProps, useDayPlanDnd } from "./dnd";
import { type DayPlan, dayPlanTargets } from "./model";

// Ordering keeps a day's chips stable as plans are added; sportless plans first.
const sportRank = (sport: string | null) =>
	sport ? CATEGORY_ORDER.indexOf(sport as Category) : -1;

function DayPlanChip({
	plan,
	isPast,
	onEdit,
}: {
	plan: DayPlan;
	isPast: boolean;
	onEdit: (plan: DayPlan) => void;
}) {
	const dnd = useDayPlanDnd();
	const Icon = sportIcon(plan.sport);
	const coach = plan.source === "coach";
	const targets = dayPlanTargets(plan);
	const effort = plan.effort == null ? null : `${plan.effort}/5`;
	const summary = [plan.note, targets, effort].filter(Boolean).join(", ");
	const label = coach ? `Coach suggestion: ${summary}` : summary;
	return (
		<div
			{...dayPlanDragProps(dnd, plan)}
			className={cn(
				"border-muted-foreground/40 bg-accent/40 text-muted-foreground group/chip flex min-w-0 items-center gap-1 rounded-md border-l-2 leading-tight transition-colors",
				coach && "border-plan/70",
				dnd && "md:cursor-grab md:active:cursor-grabbing",
				isPast && "opacity-70",
			)}
			title={label}
		>
			<button
				type="button"
				onClick={() => onEdit(plan)}
				aria-label={label}
				className="hover:bg-accent flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden rounded-md px-2 py-1.5 text-sm whitespace-nowrap tabular-nums"
			>
				{coach && (
					<CoachIcon
						fill="currentColor"
						aria-hidden="true"
						className="hidden size-3.5 shrink-0 text-plan md:block"
					/>
				)}
				<Icon size={16} className="shrink-0" />
				{plan.note && (
					<span className="min-w-0 truncate font-medium [flex-shrink:4]">
						{plan.note}
					</span>
				)}
				{targets && (
					<span className="min-w-0 truncate">
						{targets}
						{effort && ","}
					</span>
				)}
				{effort && <span className="shrink-0">{effort}</span>}
			</button>
			{dnd ? (
				<DragIcon
					size={16}
					aria-hidden="true"
					className="text-muted-foreground hidden shrink-0 self-center pr-1 opacity-0 transition-opacity md:block md:group-hover/chip:opacity-70"
				/>
			) : null}
		</div>
	);
}

export function DayPlans({
	day,
	byDay,
	onEdit,
}: {
	day: Date;
	byDay: Map<string, DayPlan[]>;
	onEdit: (plan: DayPlan) => void;
}) {
	const plans = byDay.get(dayKey(day)) ?? [];
	if (plans.length === 0) return null;
	const isPast = dayKey(day) < dayKey(new Date());
	const ordered = [...plans].sort(
		(a, b) => sportRank(a.sport) - sportRank(b.sport),
	);
	return (
		<div className="mt-auto flex flex-col gap-1 pt-1">
			{ordered.map((plan) => (
				<DayPlanChip
					key={String(plan.id)}
					plan={plan}
					isPast={isPast}
					onEdit={onEdit}
				/>
			))}
		</div>
	);
}
