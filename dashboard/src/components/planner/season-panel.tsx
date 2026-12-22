import { LoadChart } from "./load-chart";
import type { LoadRow } from "./use-weekly-load";
import { timelineMark } from "@/theme/colors";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import {
	type Block,
	contains,
	type Week,
	type WeekRace,
	weekTypes,
	raceTone,
} from "./model";

export function SeasonPanel({
	weeks,
	loads,
	blocks,
	weekRaces,
	week,
	jump,
}: {
	weeks: Week[];
	loads: LoadRow[];
	blocks: Block[];
	weekRaces: Map<string, WeekRace>;
	week: Week;
	jump: (index: number) => void;
}) {
	const current = week.season.current;
	const { start, end } = week.season;
	const span = weeks.slice(start, end + 1);
	const chart = {
		rows: loads.slice(start, end + 1),
		selected: week.index,
		jump,
		grid: { gridTemplateColumns: `repeat(${span.length},minmax(0,1fr))` },
	};
	const at = (index: number) => blocks.find((b) => contains(b, index));
	const rows = span.filter(
		(w) => w.index === start || at(w.index) !== at(w.index - 1),
	);
	const grid = chart.grid;
	return (
		<div className="text-sm [--label-width:clamp(6rem,27%,8rem)]">
			<div className="relative">
				<div
					className="pointer-events-none absolute inset-y-0 right-0 left-[var(--label-width)] z-10 grid"
					style={grid}
				>
					<span
						aria-hidden="true"
						className="w-[2px] self-stretch justify-self-center bg-foreground/30"
						style={{ gridColumn: week.index - start + 1, gridRow: 1 }}
					/>
				</div>
				{rows.map((w, i) => {
					const b = at(w.index);
					const last = (rows[i + 1]?.index ?? end + 1) - 1;
					return (
						<div
							role="group"
							key={w.index}
							className={cn(
								"-mx-2 grid grid-cols-[var(--label-width)_minmax(0,1fr)] items-center rounded-md px-2 py-1 text-left hover:bg-muted",
								week.index >= w.index && week.index <= last
									? "font-semibold"
									: "text-muted-foreground",
							)}
						>
							<button
								type="button"
								onClick={() => jump(w.index)}
								className="cursor-pointer truncate pr-2 text-left"
								title={b ? `${b.name} · ${b.period.name}` : undefined}
							>
								{b?.name ?? "Unassigned"}
								{b && (
									<span className="block truncate text-xs font-normal text-muted-foreground">
										{b.period.name}
									</span>
								)}
							</button>
							<div
								className="relative grid h-7 items-center rounded bg-muted/50"
								style={grid}
							>
								{weeks.slice(w.index, last + 1).map((item) => {
									const race = weekRaces.get(item.key);
									const type = item.type
										? weekTypes[item.type] + " week"
										: "No week type";
									return (
										<button
											key={item.key}
											type="button"
											aria-label={`Jump to ${item.number} · ${type}`}
											aria-pressed={week.index === item.index}
											title={[item.number, type, b?.name, race?.name]
												.filter(Boolean)
												.join(" · ")}
											onClick={() => jump(item.index)}
											className={cn(
												"relative mx-0.5 flex h-6 min-w-0 cursor-pointer items-center justify-center rounded-sm border-2 hover:ring-1 hover:ring-foreground",
												!item.type && "border-dashed border-muted-foreground",
											)}
											style={{
												gridRow: 1,
												gridColumn: item.index - start + 1,
												...(item.type && timelineMark(item.type, current)),
											}}
										>
											{race && (
												<RaceIcon
													className={cn("size-3 shrink-0", raceTone(race.past))}
												/>
											)}
										</button>
									);
								})}
							</div>
						</div>
					);
				})}
			</div>
			<LoadChart {...chart} />
		</div>
	);
}
