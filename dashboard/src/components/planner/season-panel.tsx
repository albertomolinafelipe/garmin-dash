import { timelineMark } from "@/theme/colors";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import {
	type Block,
	colors,
	contains,
	type Week,
	today,
	weeks,
} from "./preview";

export function SeasonPanel({
	blocks,
	raceNames,
	week,
	jump,
}: {
	blocks: Block[];
	raceNames: Map<string, string[]>;
	week: Week;
	jump: (index: number) => void;
}) {
	const current = contains(week.season, today);
	const markStyle = (block: Block) => timelineMark(colors[block.type], current);
	const { start, end } = week.season;
	const span = weeks.slice(start, end + 1);
	const races = span.filter((w) => raceNames.has(w.key));
	const at = (index: number) => blocks.find((b) => contains(b, index));
	const rows = span.filter(
		(w) => w.index === start || at(w.index) !== at(w.index - 1),
	);
	const free = span.filter((w) => !at(w.index));
	const grid = { gridTemplateColumns: `repeat(${span.length},minmax(0,1fr))` };
	return (
		<>
			<div className="grid gap-0.5" style={grid}>
				{span.map((w) => {
					const block = at(w.index);
					return (
						<button
							type="button"
							key={w.index}
							onClick={() => jump(w.index)}
							title={`${w.number} · ${block?.name ?? "Unassigned"}`}
							aria-label={`Jump to ${w.number}`}
							style={block && markStyle(block)}
							className={cn(
								"flex h-7 cursor-pointer items-center justify-center rounded-sm border hover:ring-1",
								!block && "border-dashed bg-muted",
								week === w && "ring-1 ring-foreground",
							)}
						>
							{raceNames.has(w.key) && (
								<RaceIcon className="size-3 rounded-sm bg-background text-race" />
							)}
						</button>
					);
				})}
			</div>

			<div className="text-sm">
				<div className="relative ml-[38%] mb-1 flex justify-between text-xs text-muted-foreground">
					<span>{span[0].number}</span>
					<span>{span[Math.floor(span.length / 2)].number}</span>
					<span>{span[span.length - 1].number}</span>
				</div>
				{rows.map((w, i) => {
					const b = at(w.index);
					const last = (rows[i + 1]?.index ?? end + 1) - 1;
					return (
						<button
							type="button"
							key={w.index}
							onClick={() => jump(w.index)}
							className={cn(
								"grid w-full cursor-pointer grid-cols-[38%_1fr] items-center rounded-md py-2 text-left hover:bg-muted",
								week.index >= w.index && week.index <= last
									? "font-semibold"
									: "text-muted-foreground",
							)}
						>
							<span className="truncate pr-2">{b?.name ?? "Unassigned"}</span>
							<span
								className="relative grid h-5 items-center rounded bg-muted/50"
								style={grid}
							>
								<span
									className={cn(
										"h-4 rounded border",
										!b && "border-dashed border-muted-foreground",
									)}
									style={{
										...(b && markStyle(b)),
										gridColumn: `${w.index - start + 1} / ${last - start + 2}`,
										gridRow: 1,
									}}
								/>
								<span
									className="absolute inset-y-0 w-px bg-foreground/30"
									style={{
										left: `${(100 * (week.index - start + 0.5)) / span.length}%`,
									}}
								/>
								{races
									.filter((r) => r.index >= w.index && r.index <= last)
									.map((r) => (
										<RaceIcon
											key={r.index}
											className="size-3 rounded-sm bg-background text-race"
											style={{ gridColumn: r.index - start + 1, gridRow: 1 }}
										/>
									))}
							</span>
						</button>
					);
				})}
			</div>

			{free.length > 0 && (
				<button
					type="button"
					className="cursor-pointer self-end text-sm text-muted-foreground hover:underline"
					onClick={() => jump(free[0].index)}
				>
					{free.length} unassigned
				</button>
			)}
		</>
	);
}
