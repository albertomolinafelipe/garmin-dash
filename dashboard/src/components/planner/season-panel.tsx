import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "@/theme/icons";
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

const PAGE_SIZE = 20;

function BlockLabel({
	block,
	before,
	after,
	count,
	onClick,
}: {
	block?: Block;
	before: number;
	after: number;
	count: number;
	onClick: () => void;
}) {
	const text = useRef<HTMLSpanElement>(null);
	const [side, setSide] = useState<"left" | "right" | "above">("above");
	useLayoutEffect(() => {
		const label = text.current!;
		const row = label.parentElement!.parentElement!;
		function place() {
			const column = row.getBoundingClientRect().width / count;
			const needed = label.getBoundingClientRect().width + 16;
			setSide(
				before * column >= needed
					? "left"
					: after * column >= needed
						? "right"
						: "above",
			);
		}
		place();
		const observer = new ResizeObserver(place);
		observer.observe(row);
		observer.observe(label);
		return () => observer.disconnect();
	}, [before, after, count]);
	return (
		<button
			type="button"
			onClick={onClick}
			title={block ? `${block.name} · ${block.period.name}` : undefined}
			className={cn(
				"relative z-10 min-w-0 cursor-pointer truncate px-2 text-left text-xs text-foreground",
				side === "above" && "mb-1",
			)}
			style={{
				gridColumn:
					side === "left"
						? `1 / span ${before}`
						: side === "right"
							? `${count - after + 1} / -1`
							: "1 / -1",
				gridRow: side === "above" ? 1 : 2,
			}}
		>
			<span ref={text} className="inline-block w-max whitespace-nowrap">
				{block?.name ?? "Unassigned"}
				{block && (
					<span className="font-normal text-muted-foreground">
						{" "}
						· {block.period.name}
					</span>
				)}
			</span>
		</button>
	);
}

export function SeasonPanel({
	actions,
	weeks,
	loads,
	blocks,
	weekRaces,
	week,
	jump,
}: {
	actions: ReactNode;
	weeks: Week[];
	loads: LoadRow[];
	blocks: Block[];
	weekRaces: Map<string, WeekRace>;
	week: Week;
	jump: (index: number) => void;
}) {
	const highlighted = week.season.highlighted;
	const season = week.season;
	const total = season.end - season.start + 1;
	// Keep calendar selections visible without snapping back to a page boundary.
	const [position, setPosition] = useState(0);
	const selected = week.index - season.start;
	const offset = Math.max(
		0,
		selected - PAGE_SIZE + 1,
		Math.min(position, selected, total - PAGE_SIZE),
	);
	if (position !== offset) setPosition(offset);
	const start = season.start + offset;
	const end = Math.min(start + PAGE_SIZE - 1, season.end);
	function slide(step: -1 | 1) {
		setPosition(offset + step);
		// Only move the selection if it would otherwise leave the window.
		if (
			(step === 1 && week.index === start) ||
			(step === -1 && week.index === end)
		)
			jump(week.index + step);
	}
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
		<div className="text-sm">
			<div className="mb-4 flex flex-wrap items-center justify-between gap-2">
				<div className="flex min-w-0 flex-wrap items-center gap-x-3">
					<h2 className="min-w-0 break-words text-xl font-semibold tracking-tight">
						{season.name}
					</h2>
					<div className="flex items-center gap-1 text-muted-foreground">
						<span
							className="whitespace-nowrap"
							title={`${weeks[season.start].number} – ${weeks[season.end].number}`}
						>
							{total} {total === 1 ? "week" : "weeks"}
						</span>
						{total > PAGE_SIZE && (
							<div className="flex items-center text-muted-foreground">
								<Button
									size="icon"
									variant="ghost"
									className="size-7"
									aria-label="Previous timeline week"
									disabled={offset === 0}
									onClick={() => slide(-1)}
								>
									<ChevronLeft />
								</Button>
								<span aria-live="polite" className="sr-only">
									Weeks {offset + 1}–{offset + span.length} of {total}
								</span>
								<Button
									size="icon"
									variant="ghost"
									className="size-7"
									aria-label="Next timeline week"
									disabled={end === season.end}
									onClick={() => slide(1)}
								>
									<ChevronRight />
								</Button>
							</div>
						)}
					</div>
				</div>
				{actions}
			</div>
			<div className="relative grid gap-3">
				<div
					className="pointer-events-none absolute inset-y-0 inset-x-0 grid"
					style={grid}
				>
					<span
						aria-hidden="true"
						className="w-[2px] self-stretch justify-self-center bg-foreground/15"
						style={{ gridColumn: week.index - start + 1, gridRow: 1 }}
					/>
				</div>
				{rows.map((w, i) => {
					const b = at(w.index);
					const last = (rows[i + 1]?.index ?? end + 1) - 1;
					const visible = weeks.slice(w.index, last + 1);
					return (
						<div
							role="group"
							key={w.index}
							style={grid}
							className={cn(
								"grid min-h-9 items-center rounded-md py-1.5 text-left transition-colors hover:bg-muted/40",
								week.index >= w.index && week.index <= last
									? "bg-muted/30 font-semibold"
									: "bg-muted/15",
							)}
						>
							<BlockLabel
								block={b}
								before={w.index - start}
								after={end - last}
								count={span.length}
								onClick={() => jump(w.index)}
							/>
							{visible.map((item) => {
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
											gridRow: 2,
											gridColumn: item.index - start + 1,
											...(item.type && timelineMark(item.type, highlighted)),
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
					);
				})}
			</div>
			<LoadChart {...chart} />
		</div>
	);
}
