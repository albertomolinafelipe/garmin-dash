import { inactiveBlockFilter } from "@/theme/colors";
import { useLayoutEffect, useRef, useState } from "react";
import { Plus } from "@/theme/icons";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { format, parseISO, startOfISOWeek } from "date-fns";
import { useRacesQuery } from "@/graphql/hooks";
import { RacesCard } from "@/components/planner/races-card";
import { BlockEditor } from "@/components/planner/block-editor";
import { SeasonPanel } from "@/components/planner/season-panel";
import {
	type Block,
	blockStyle,
	colors,
	contains,
	months,
	sample,
	seasons,
	today,
	weeks,
} from "@/components/planner/preview";
import { PanelNav } from "@/components/panel-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Planner() {
	const [blocks, setBlocks] = useState(sample);
	const [focus, setFocus] = useState(today);
	const [draft, setDraft] = useState<Block | null>(null);
	const feed = useRef<HTMLDivElement>(null);
	const { data: races } = useRacesQuery();
	const raceNames = new Map<string, string[]>();
	for (const race of races ?? []) {
		const key = format(
			startOfISOWeek(parseISO(String(race.date))),
			"yyyy-MM-dd",
		);
		raceNames.set(key, [...(raceNames.get(key) ?? []), race.name]);
	}
	const week = weeks[focus];
	const season = week.season;
	const at = (index: number) => blocks.find((b) => contains(b, index));
	function jump(index: number) {
		setFocus(index);
		const list = feed.current;
		const cell = list?.querySelector<HTMLElement>(`[data-week="${index}"]`);
		if (list && cell) {
			list.scrollTop =
				cell.offsetTop - (list.clientHeight - cell.offsetHeight) * 0.4;
		}
	}
	function alignCurrentPlan() {
		const current = weeks[today].season;
		const start =
			sample.find((block) => contains(current, block.start))?.start ??
			current.start;
		const list = feed.current;
		const row = list
			?.querySelector(`[data-week="${start}"]`)
			?.closest("section");
		if (list && row) list.scrollTop = row.offsetTop;
	}
	useLayoutEffect(alignCurrentPlan, []);
	// Follow the season under the reading line, without changing the selected
	// week every time the user scrolls inside the same season.
	function follow() {
		const list = feed.current;
		if (!list) return;
		const line = list.scrollTop + list.clientHeight * 0.4;
		if (
			list.clientHeight &&
			list.scrollTop + list.clientHeight >= list.scrollHeight - 1
		) {
			if (season.end !== weeks.length - 1) setFocus(weeks.length - 1);
			return;
		}
		const row = Array.from(
			list.querySelectorAll<HTMLElement>("[data-month]"),
		).find((el) => el.offsetTop + el.offsetHeight > line);
		if (!row) return;
		const items = months[Number(row.dataset.month)].items;
		if (!items.some((w) => w.season === season)) setFocus(items[0].index);
	}
	function edit(index: number) {
		setDraft(
			at(index) ?? {
				start: index,
				end: index,
				type: "Base",
				name: "",
				intention: "",
			},
		);
	}
	return (
		<main className="@container p-3 lg:p-4">
			<div className="grid gap-4 @4xl:h-[calc(100svh-2rem)] @4xl:grid-cols-[minmax(0,1.55fr)_minmax(21rem,1fr)] @4xl:grid-rows-[minmax(0,1fr)]">
				<Card className="h-[55svh] min-w-0 gap-0 overflow-hidden py-0 @4xl:h-full">
					<div
						aria-label="Season calendar"
						role="region"
						ref={feed}
						onScroll={follow}
						className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 [scrollbar-width:thin]"
					>
						{months.map(({ name, items }, i) => (
							<section
								key={name}
								data-month={i}
								className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3 pt-3"
							>
								<h2
									className="self-center text-center text-xs font-medium tabular-nums text-muted-foreground"
									aria-label={name}
								>
									<span className="block border-b border-current/40 pb-0.5">
										{name.slice(0, 2)}
									</span>
									<span className="block pt-0.5">{name.slice(3)}</span>
								</h2>
								<div className="grid grid-cols-5 gap-3">
									{items.map((w) => {
										const b = at(w.index);
										const race = raceNames.get(w.key)?.join(" · ");
										return (
											<button
												type="button"
												data-week={w.index}
												style={{
													...(b && blockStyle(colors[b.type])),
													filter: contains(w.season, today)
														? undefined
														: inactiveBlockFilter,
												}}
												key={w.index}
												aria-current={w.index === today ? "date" : undefined}
												aria-pressed={w.index === focus}
												title={`${w.range} · ${b?.name ?? "Unassigned"}${race ? ` · ${race}` : ""}`}
												onClick={() => setFocus(w.index)}
												className={cn(
													"@container/week flex min-h-22 min-w-0 cursor-pointer flex-col justify-between gap-2 rounded-lg border p-1.5 text-left text-xs hover:ring-1 @4xl:p-2.5",
													!b &&
														"border-dashed bg-muted/25 text-muted-foreground",
													w.index === focus &&
														"ring-2 ring-foreground ring-offset-1 ring-offset-background",
												)}
											>
												<span className="flex flex-wrap items-baseline justify-between gap-x-1 tabular-nums">
													<strong className="inline-flex items-center gap-1 text-base font-semibold">
														{w.number}
														{w.index === today && (
															<span className="size-1.5 rounded-full bg-current" />
														)}
													</strong>
													<span className="whitespace-nowrap">
														{format(parseISO(w.key), "dd/MM")}
													</span>
												</span>
												<span className="flex items-center justify-between gap-1">
													{b ? (
														<span className="line-clamp-2 min-w-0 font-medium @[7rem]/week:text-sm [overflow-wrap:anywhere]">
															{b.name}
														</span>
													) : (
														<Plus className="size-4" />
													)}
													{race && (
														<RaceIcon className="size-3.5 shrink-0 text-race" />
													)}
												</span>
											</button>
										);
									})}
								</div>
							</section>
						))}
						<p className="py-4 text-center text-xs text-muted-foreground">
							52 weeks ahead · End of preview
						</p>
					</div>
				</Card>
				<aside className="flex min-w-0 flex-col gap-3 @4xl:overflow-y-auto [scrollbar-width:thin]">
					<Card className="gap-3 p-4">
						<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1">
							<span className="text-sm text-muted-foreground">
								{contains(season, today)
									? "Current"
									: season.start > today
										? "Upcoming"
										: "Past"}
							</span>
							<h2 className="text-center text-xl font-semibold tracking-tight">
								{season.name}
							</h2>
							<div className="justify-self-end">
								<PanelNav
									unit="season"
									canForward={season.end < weeks.length - 1}
									back={() =>
										jump(
											seasons[Math.max(0, seasons.indexOf(season) - 1)].start,
										)
									}
									forward={() => jump(season.end + 1)}
									latest={() => jump(weeks.length - 1)}
								/>
							</div>
						</div>
						<div className="text-center text-sm text-muted-foreground">
							{weeks[season.start].start} – {weeks[season.end].end} ·{" "}
							{season.end - season.start + 1} weeks
						</div>
						<SeasonPanel
							raceNames={raceNames}
							blocks={blocks.filter((b) => contains(season, b.start))}
							week={week}
							jump={jump}
						/>
					</Card>
					<Card className="gap-3 p-4">
						<div className="flex items-center justify-between gap-2">
							<div>
								<h3 className="text-lg font-semibold break-words">
									{at(focus)?.name ?? "Unassigned week"}
								</h3>
								<div className="text-sm text-muted-foreground">
									{week.number} · {week.range}
								</div>
							</div>
							<Button size="sm" variant="outline" onClick={() => edit(focus)}>
								{at(focus) ? "Edit block" : "New block"}
							</Button>
						</div>
						{at(focus)?.intention && (
							<p className="text-sm text-muted-foreground break-words">
								{at(focus)?.intention}
							</p>
						)}
						{raceNames.get(week.key)?.join(" · ") && (
							<div className="flex items-center gap-2 text-sm">
								<RaceIcon className="size-4 text-race" />
								{raceNames.get(week.key)?.join(" · ")}
							</div>
						)}
					</Card>
					<RacesCard />
					{/* Temporary palette review panel. */}
					<Card className="gap-3 p-4">
						<h3 className="font-semibold">Block colours</h3>
						<dl className="grid gap-2">
							{Object.entries(colors).map(([type, token]) => (
								<div
									key={type}
									className="flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm"
									style={blockStyle(token)}
								>
									<dt className="flex items-center gap-2 font-medium">
										<span
											className="size-3 rounded-sm"
											style={{ backgroundColor: `var(--${token})` }}
										/>
										{type}
									</dt>
									<dd className="font-mono text-xs">{token}</dd>
								</div>
							))}
						</dl>
					</Card>
				</aside>
			</div>
			{draft && (
				<BlockEditor
					original={draft}
					blocks={blocks}
					onChange={(next) => {
						const saved = next.find((b) => !blocks.includes(b));
						setBlocks(next);
						if (saved && !contains(saved, focus)) jump(saved.start);
						setDraft(null);
					}}
					close={() => setDraft(null)}
				/>
			)}
		</main>
	);
}
