import { format, parseISO } from "date-fns";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { blockRail, blockColors } from "@/theme/colors";
import { Plus } from "@/theme/icons";
import { type Block, type Week, contains, today } from "./preview";

export function WeekCard({
	week,
	block,
	race,
	selected,
	onSelect,
}: {
	week: Week;
	block?: Block;
	race?: string;
	selected: boolean;
	onSelect: () => void;
}) {
	// Browsing another season shouldn't promote it to the active plan.
	const current = contains(week.season, today);
	const upcoming = week.season.start > today;
	const token = block && blockColors[block.type];
	const active = token && current;
	return (
		<button
			type="button"
			data-week={week.index}
			style={active ? blockRail(token) : undefined}
			aria-current={week.index === today ? "date" : undefined}
			aria-pressed={selected}
			title={`${week.range} · ${block?.name ?? "Unassigned"}${race ? ` · ${race}` : ""}`}
			onClick={onSelect}
			className={cn(
				"@container/week flex min-h-22 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-lg border text-left text-xs hover:ring-1",
				!active && "bg-background text-muted-foreground",
				(upcoming || !block) && "border-dashed",
				selected &&
					"ring-2 ring-foreground ring-offset-1 ring-offset-background",
			)}
		>
			<span className="flex flex-wrap items-baseline justify-between gap-x-1 p-1.5 tabular-nums @4xl:p-2.5">
				<strong className="inline-flex items-center gap-1 text-base font-semibold">
					{week.number}
					{week.index === today && (
						<span className="size-1.5 rounded-full bg-current" />
					)}
				</strong>
				<span className="whitespace-nowrap">
					{format(parseISO(week.key), "dd/MM")}
				</span>
			</span>
			<span className="flex flex-1 items-end justify-between gap-1 p-1.5 @4xl:px-2.5 @4xl:pb-2.5">
				{block ? (
					<span className="line-clamp-2 min-w-0 font-medium @[7rem]/week:text-sm [overflow-wrap:anywhere]">
						{block.name}
					</span>
				) : (
					<Plus className="size-4" />
				)}
				{race && (
					<RaceIcon className="size-4 shrink-0 rounded-sm bg-background p-px text-race" />
				)}
			</span>
		</button>
	);
}
