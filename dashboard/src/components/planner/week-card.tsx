import { format, parseISO } from "date-fns";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { weekRail, weekColors } from "@/theme/colors";
import { Plus } from "@/theme/icons";
import {
	type Block,
	type Week,
	weekTypes,
	type WeekRace,
	raceTone,
} from "./model";

export function WeekCard({
	week,
	block,
	race,
	selected,
	onSelect,
}: {
	week: Week;
	block?: Block;
	race?: WeekRace;
	selected: boolean;
	onSelect: () => void;
}) {
	// Browsing another season shouldn't promote it to the active plan.
	const upcoming = week.season.upcoming;
	const token = week.type && weekColors[week.type];
	const active = token && week.season.current;
	return (
		<button
			type="button"
			data-week={week.index}
			data-date={week.key}
			style={active ? weekRail(token) : undefined}
			aria-current={week.today ? "date" : undefined}
			aria-pressed={selected}
			title={`${week.range} · ${week.type ? weekTypes[week.type] + " · " : ""}${block?.name ?? "Unassigned"}${race ? ` · ${race.name}` : ""}`}
			onClick={onSelect}
			className={cn(
				"@container/week flex min-h-24 min-w-0 cursor-pointer flex-col justify-between gap-2 p-2.5 @4xl:p-3.5 overflow-hidden rounded-lg border text-left text-xs hover:ring-1",
				week.today ? "bg-calendar-day" : "bg-background",
				!active && "text-muted-foreground",
				(upcoming || (!block && !week.type)) && "border-dashed",
				selected &&
					!week.today &&
					"ring-2 ring-foreground ring-offset-1 ring-offset-background",
			)}
		>
			<span className="flex flex-wrap items-baseline justify-between gap-x-1 tabular-nums">
				<strong className="inline-flex items-center gap-1 text-base font-semibold">
					{week.number}
					{week.today && <span className="size-1.5 rounded-full bg-current" />}
				</strong>
				<span className="whitespace-nowrap">
					{format(parseISO(week.key), "dd/MM")}
				</span>
			</span>
			<span className="flex flex-1 items-end justify-between gap-1">
				{week.type ? (
					<span className="min-w-0 font-medium @[7rem]/week:text-sm [overflow-wrap:anywhere]">
						{weekTypes[week.type]}
					</span>
				) : block ? (
					<span className="line-clamp-2 min-w-0 font-medium @[7rem]/week:text-sm [overflow-wrap:anywhere]">
						<span className="text-muted-foreground">{block.name}</span>
					</span>
				) : (
					<Plus className="size-4" />
				)}
				{race && (
					<RaceIcon className={cn("size-4 shrink-0", raceTone(race.past))} />
				)}
			</span>
		</button>
	);
}
