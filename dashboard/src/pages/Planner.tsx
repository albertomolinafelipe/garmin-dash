import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { toast } from "sonner";
import { Pencil } from "@/theme/icons";
import { WeeklyProgress } from "@/components/planner/weekly-progress";
import { useWeeklyLoad } from "@/components/planner/use-weekly-load";
import { toIsoWeek } from "@/lib/plans";
import { parseISO } from "date-fns";
import { useSearchParams } from "react-router-dom";
import { useMemo, useLayoutEffect, useRef, useState } from "react";
import { WeekMix } from "@/components/planner/week-mix";
import { WeekCard } from "@/components/planner/week-card";
import { raceIcon as RaceIcon } from "@/lib/plans";

import {
	usePlannerQuery,
	useRacesQuery,
	useRemoveSeasonMutation,
} from "@/graphql/hooks";
import { RacesCard } from "@/components/planner/races-card";
import { BlockEditor } from "@/components/planner/block-editor";
import { SeasonPanel } from "@/components/planner/season-panel";
import {
	type Block,
	buildPlanner,
	groupRaces,
	raceTone,
	contains,
	weekTypes,
	type PlannerModel,
} from "@/components/planner/model";
import { SeasonEditor } from "@/components/planner/season-editor";
import { PanelNav } from "@/components/panel-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Planner() {
	const query = usePlannerQuery();
	const model = useMemo(
		() => query.data && buildPlanner(query.data),
		[query.data],
	);
	if (!model)
		return (
			<main className="p-(--page-padding)">
				{query.isError ? (
					<Card className="items-center p-6" role="alert">
						Could not load the planner.
						<Button onClick={() => query.refetch()}>Retry</Button>
					</Card>
				) : (
					"Loading planner…"
				)}
			</main>
		);
	if (!model.initial)
		return (
			<main className="grid gap-4 p-(--page-padding) lg:grid-cols-[1.3fr_1fr]">
				<Card className="items-center justify-center p-8 text-center">
					<h2 className="text-xl font-semibold">Plan your first season</h2>
					<p className="text-sm text-muted-foreground">
						Set a date range, then add training blocks and week types.
					</p>
					<SeasonEditor weeks={[]} onCreated={() => {}} />
				</Card>
				<RacesCard />
			</main>
		);
	return <Calendar model={model} />;
}
function Calendar({ model }: { model: PlannerModel }) {
	const { weeks, initial, months, blocks, seasons, periods } = model;
	const [seasonStart, setSeasonStart] = useState<string | null>(null);
	const [params] = useSearchParams();
	const requested = params.get("week");
	const linked = requested
		? weeks.find((w) => toIsoWeek(parseISO(w.key)) === requested)
		: undefined;
	const [selected, setSelected] = useState(linked?.key ?? initial!.key);
	const load = useWeeklyLoad(weeks);
	const focus = (weeks.find((w) => w.key === selected) ?? initial!).index;
	const setFocus = (index: number) => setSelected(weeks[index].key);
	const [draft, setDraft] = useState<{
		block: Block;
		model: PlannerModel;
	} | null>(null);
	const feed = useRef<HTMLDivElement>(null);
	const { data: races } = useRacesQuery();
	const weekRaces = groupRaces(races ?? []);
	const week = weeks[focus];
	const race = weekRaces.get(week.key);
	const season = week.season;
	const removeSeason = useRemoveSeasonMutation();
	const selectedBlock = blocks.find((b) => contains(b, focus));
	const blockWeeks = selectedBlock
		? weeks.slice(selectedBlock.start, selectedBlock.end + 1)
		: [];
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
		if (linked) {
			jump(linked.index);
			return;
		}
		const current = initial!.season;
		const start =
			blocks.find((block) => contains(current, block.start))?.start ??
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
			list.scrollHeight > list.clientHeight &&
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
		if (items.some((w) => w.season === season)) return;
		const planned = items.find((w) => w.index !== null);
		if (planned?.index != null) setFocus(planned.index);
		else if (items[0].key > weeks.at(-1)!.key && season !== seasons.at(-1))
			setFocus(weeks.length - 1);
	}
	function edit(index: number) {
		setDraft({
			model,
			block: at(index) ?? {
				start: index,
				end: index,
				period: periods.find((p) => p.name === "Base") ?? periods[0],
				name: "",
				intention: "",
			},
		});
	}
	return (
		<main className="@container p-(--page-padding)">
			<div className="grid gap-4 @4xl:h-(--page-content-height) @4xl:grid-cols-[minmax(0,1.3fr)_minmax(22rem,1fr)] @4xl:grid-rows-[minmax(0,1fr)]">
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
									{items.map((w) => (
										<WeekCard
											key={w.key}
											week={w}
											block={w.index === null ? undefined : at(w.index)}
											race={weekRaces.get(w.key)}
											selected={focus === w.index}
											onSelect={() =>
												w.index === null
													? setSeasonStart(w.key)
													: setFocus(w.index)
											}
										/>
									))}
								</div>
							</section>
						))}
					</div>
				</Card>
				<aside className="flex min-w-0 flex-col gap-3 @4xl:overflow-y-auto [scrollbar-width:thin]">
					<Card className="gap-4 p-4">
						<div className="flex items-start justify-between gap-2">
							<div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
								<h2 className="min-w-0 break-words text-xl font-semibold tracking-tight">
									{season.name}
								</h2>
								<span className="whitespace-nowrap text-sm text-muted-foreground">
									{season.end - season.start + 1}{" "}
									{season.end === season.start ? "week" : "weeks"} (
									{weeks[season.start].number} - {weeks[season.end].number})
								</span>
							</div>
							<div className="flex shrink-0 items-center gap-1 text-muted-foreground">
								{seasons.length > 1 && (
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
								)}
								<ConfirmDeleteButton
									key={`delete-${season.id}`}
									label={`Delete season ${season.name} and its blocks`}
									pending={
										removeSeason.isPending &&
										removeSeason.variables?.id === season.id
									}
									onConfirm={() =>
										removeSeason.mutate(
											{ id: season.id },
											{
												onError: () =>
													toast.error("Could not delete season. Try again."),
											},
										)
									}
								/>
								<SeasonEditor
									key={seasonStart}
									requestedStart={seasonStart}
									onClose={() => setSeasonStart(null)}
									weeks={weeks}
									onCreated={(date) => {
										setSelected(date);
										requestAnimationFrame(() =>
											feed.current
												?.querySelector('[data-date="' + date + '"]')
												?.scrollIntoView({ block: "nearest" }),
										);
									}}
								/>
							</div>
						</div>
						<SeasonPanel
							loads={load.rows}
							weeks={weeks}
							weekRaces={weekRaces}
							blocks={blocks.filter((b) => contains(season, b.start))}
							week={week}
							jump={jump}
						/>
						{load.error && (
							<p role="alert" className="text-xs text-destructive">
								{load.error}
							</p>
						)}
					</Card>
					<Card className="gap-3 p-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1">
								<h3 className="text-lg font-semibold break-words">
									{selectedBlock?.name ?? "Unassigned week"}
								</h3>
								{selectedBlock && (
									<>
										<span className="text-sm text-muted-foreground">
											{selectedBlock.period.name}
										</span>
										<WeekMix weeks={blockWeeks} separator=" " />
									</>
								)}
							</div>
							<Button
								disabled={!periods.length}
								size={selectedBlock ? "icon" : "sm"}
								className={selectedBlock ? "size-8" : undefined}
								title={selectedBlock ? "Edit block" : undefined}
								aria-label={selectedBlock ? "Edit block" : undefined}
								variant="outline"
								onClick={() => edit(focus)}
							>
								{selectedBlock ? <Pencil /> : "New block"}
							</Button>
						</div>
						{selectedBlock?.intention && (
							<p className="text-sm break-words text-muted-foreground">
								{selectedBlock.intention}
							</p>
						)}

						<div className="@container">
							<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
								<div className="flex grow flex-col rounded-md bg-background px-3 py-2 @2xl:flex-row @2xl:items-baseline @2xl:justify-between @2xl:gap-2">
									<span className="font-medium">
										{week.number} ·{" "}
										{week.type
											? weekTypes[week.type] + " week"
											: "No week type"}
									</span>
									<span className="text-xs text-muted-foreground">
										{week.range}
									</span>
								</div>
								<WeeklyProgress row={load.rows[focus]} />
							</div>
						</div>
						{race && (
							<div className="flex items-center gap-2 text-sm">
								<RaceIcon className={"size-4 " + raceTone(race.past)} />
								{race.name}
							</div>
						)}
					</Card>
					<RacesCard />
				</aside>
			</div>

			{draft && (
				<BlockEditor
					original={draft.block}
					model={draft.model}
					loads={load.ready ? load.rows : []}
					onSaved={(saved) => {
						const start = draft.model.weeks[saved.start].key;
						const end = draft.model.weeks[saved.end].key;
						if (week.key < start || week.key > end) {
							const target = weeks.find((w) => w.key === start);
							if (target) jump(target.index);
						}
						setDraft(null);
					}}
					close={() => setDraft(null)}
				/>
			)}
		</main>
	);
}
