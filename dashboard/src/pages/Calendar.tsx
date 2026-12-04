import {
	type ComponentProps,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";

import { SelectableCell } from "@/components/calendar/cell";
import {
	DayPlanDialog,
	type DayPlanTarget,
} from "@/components/calendar/day-plan-dialog";
import { DayPlans } from "@/components/calendar/day-plans";
import {
	dayDropProps,
	DayPlanDndProvider,
	useDayPlanDnd,
} from "@/components/calendar/dnd";
import { DayJournal } from "@/components/calendar/day-journal";
import { DayEvent, DayRaces } from "@/components/calendar/events";
import {
	JournalDialog,
	type JournalTarget,
} from "@/components/calendar/journal-dialog";
import {
	addDays,
	type DayPlan,
	type JournalEntry,
	startOfWeek,
	WEEKDAYS,
} from "@/components/calendar/model";
import {
	ObjectiveDialog,
	type ObjectiveTarget,
} from "@/components/calendar/objective-dialog";
import {
	indexActivitiesByDay,
	useCalendarData,
} from "@/components/calendar/use-calendar-data";
import { useDayRangeDrag } from "@/components/calendar/use-day-range-drag";
import { useMonthKeys } from "@/components/calendar/use-month-keys";
import {
	TotalRow,
	WeekNotePreview,
	WeekObjectives,
} from "@/components/calendar/week-column";
import { WeekNoteDialog } from "@/components/calendar/week-note-dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toIsoWeek } from "@/lib/plans";
import {
	type Category,
	CATEGORY_ORDER,
	categoryColor,
	categoryIcon,
	categoryOf,
	iconifyIcon,
} from "@/lib/activity-types";
import { dayKey, fmtDuration, LOCALE } from "@/lib/format";
import { useWeekZ2, type WeekRuns } from "@/components/calendar/use-week-z2";
import { cn } from "@/lib/utils";

export function Calendar() {
	return (
		<DayPlanDndProvider>
			<CalendarInner />
		</DayPlanDndProvider>
	);
}

// Month token 'YYYY-MM' <-> Date (first of month), used to persist the viewed
// month in the URL so returning from an activity lands on the same month.
function monthToken(date: Date): string {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}
const JournalIcon = iconifyIcon("mdi:notebook-outline");

function parseMonthToken(token: string | null): Date | null {
	if (!token) return null;
	const match = /^(\d{4})-(\d{2})$/.exec(token);
	if (!match) return null;
	return new Date(Number(match[1]), Number(match[2]) - 1, 1);
}

function ScrollableDayCell({
	children,
	className,
	contentClassName,
	...props
}: ComponentProps<typeof SelectableCell>) {
	const scrollRef = useRef<HTMLDivElement>(null);
	const [hasMoreBelow, setHasMoreBelow] = useState(false);
	const updateShadow = useCallback(() => {
		const element = scrollRef.current;
		if (!element) return;
		setHasMoreBelow(
			element.scrollHeight - element.scrollTop - element.clientHeight > 1,
		);
	}, []);

	useEffect(() => {
		updateShadow();
		const element = scrollRef.current;
		if (!element) return;
		const observer = new ResizeObserver(updateShadow);
		observer.observe(element);
		return () => observer.disconnect();
	});

	return (
		<SelectableCell
			className={cn("min-h-0 min-w-0", className)}
			contentClassName="h-full"
			{...props}
		>
			<div
				ref={scrollRef}
				onScroll={updateShadow}
				className={cn(
					"flex h-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
					contentClassName,
				)}
			>
				{children}
			</div>
			{hasMoreBelow ? (
				<div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/20 to-transparent dark:from-black/40" />
			) : null}
		</SelectableCell>
	);
}

function CalendarInner() {
	const [searchParams, setSearchParams] = useSearchParams();
	const cursor = parseMonthToken(searchParams.get("month")) ?? new Date();
	const setCursor = (date: Date) =>
		setSearchParams(
			(prev) => {
				prev.set("month", monthToken(date));
				return prev;
			},
			{ replace: true },
		);
	// Shared by the toolbar chevrons and the j/k keys. `replace` above keeps
	// holding a key down from stacking up one history entry per month.
	const stepMonth = (direction: 1 | -1) =>
		setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1));
	useMonthKeys(stepMonth);
	const [filter, setFilter] = useState<Category | null>(null);
	const dnd = useDayPlanDnd();
	const {
		activities,
		isLoading,
		dayPlansByDay,
		objectivesByWeek,
		noteByWeek,
		racesByDay,
		journalByDay,
		journalKinds,
		totalsByWeekStart,
		activitiesByWeek,
	} = useCalendarData();
	const [planTarget, setPlanTarget] = useState<DayPlanTarget | null>(null);
	const [objectiveTarget, setObjectiveTarget] =
		useState<ObjectiveTarget | null>(null);
	const [noteWeek, setNoteWeek] = useState<string | null>(null);
	const [journalTarget, setJournalTarget] = useState<JournalTarget | null>(null);
	// Dragging across day cells opens the journal dialog on that range.
	const rangeDrag = useDayRangeDrag((from, to) =>
		setJournalTarget({ day: new Date(), range: { from, to } }),
	);

	const byDay = useMemo(
		() =>
			indexActivitiesByDay(
				activities,
				(a) => !filter || categoryOf(a.activity_type, a.subtype) === filter,
			),
		[activities, filter],
	);

	const weeks = useMemo(() => {
		const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
		const last = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
		const start = startOfWeek(first);
		const end = startOfWeek(last);
		const out: Date[] = [];
		for (let w = start; w <= end; w = addDays(w, 7)) out.push(new Date(w));
		return out;
	}, [cursor]);

	const presentCats = useMemo(() => {
		const set = new Set<Category>();
		for (const a of activities) set.add(categoryOf(a.activity_type, a.subtype));
		return CATEGORY_ORDER.filter((c) => set.has(c));
	}, [activities]);

	// Running activity ids per visible week, so the zone-2 aggregate stays scoped
	// to the month on screen.
	const weekRuns = useMemo<WeekRuns[]>(
		() =>
			weeks.map((w) => {
				const iso = toIsoWeek(w);
				const ids = (activitiesByWeek.get(iso) ?? [])
					.filter((a) => categoryOf(a.activity_type, a.subtype) === "running")
					.map((a) => Number(a.id));
				return { key: iso, ids };
			}),
		[weeks, activitiesByWeek],
	);
	const z2ByWeek = useWeekZ2(weekRuns);

	const month = cursor.toLocaleDateString(LOCALE, {
		month: "long",
		year: "numeric",
	});

	return (
		<div className="flex h-full min-h-[520px] flex-col gap-4 p-4">
			<DayPlanDialog target={planTarget} onClose={() => setPlanTarget(null)} />
			<ObjectiveDialog
				target={objectiveTarget}
				onClose={() => setObjectiveTarget(null)}
			/>
			<WeekNoteDialog
				week={noteWeek}
				note={noteWeek ? noteByWeek.get(noteWeek) : undefined}
				onClose={() => setNoteWeek(null)}
			/>
			<JournalDialog
				target={journalTarget}
				onClose={() => setJournalTarget(null)}
			/>
			{/* Toolbar */}
			<div className="relative flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-wrap items-center gap-4">
					<div className="flex items-center gap-1">
						<Button
							variant="outline"
							size="icon"
							aria-label="Today"
							onClick={() => setCursor(new Date())}
						>
							<CalendarDays />
						</Button>
						<Button
							variant="outline"
							size="icon"
							aria-label="Previous month"
							title="Previous month (k)"
							onClick={() => stepMonth(-1)}
						>
							<ChevronUp />
						</Button>
						<Button
							variant="outline"
							size="icon"
							aria-label="Next month"
							title="Next month (j)"
							onClick={() => stepMonth(1)}
						>
							<ChevronDown />
						</Button>
					</div>
					<div className="text-sm font-semibold sm:hidden">{month}</div>
					<Separator orientation="vertical" className="hidden h-6 sm:block" />
					{/* Day cells open the plan dialog, so journal entries need their own
					    entry point. Opens on today; the range picker covers the rest. */}
					<Button
						variant="outline"
						size="icon"
						aria-label="Add journal entry"
						onClick={() => setJournalTarget({ day: new Date() })}
					>
						<JournalIcon />
					</Button>
					<Separator orientation="vertical" className="hidden h-6 sm:block" />
					<div className="flex items-center gap-1">
						{presentCats.map((c) => {
							const Icon = categoryIcon[c];
							const active = filter === c;
							return (
								<Button
									key={c}
									variant="ghost"
									size="icon"
									aria-label={`Filter ${c}`}
									aria-pressed={active}
									onClick={() => setFilter(active ? null : c)}
									style={
										active
											? { backgroundColor: categoryColor[c], color: "#fff" }
											: { color: categoryColor[c] }
									}
								>
									<Icon />
								</Button>
							);
						})}
					</div>
				</div>
				<div className="hidden text-sm font-semibold sm:block md:absolute md:left-1/2 md:-translate-x-1/2">
					{month}
				</div>
			</div>

			{/* Month grid + week-totals column */}
			<div
				className={cn(
					"bg-card flex min-h-0 flex-1 overflow-hidden rounded-xl border",
					// Without this a drag across cells selects the day numbers as text.
					rangeDrag.dragging && "select-none",
				)}
			>
				{/* Days */}
				<div className="flex min-w-0 flex-1 flex-col">
					<div className="grid grid-cols-7 border-b">
						{WEEKDAYS.map((d) => (
							<div
								key={d}
								className="text-muted-foreground flex h-9 items-center justify-center text-[11px] font-medium tracking-wide uppercase"
							>
								{d}
							</div>
						))}
					</div>
					<div className="flex min-h-0 flex-1 flex-col">
						{weeks.map((w) => (
							<div
								key={dayKey(w)}
								className="grid min-h-0 flex-1 grid-cols-7 border-b last:border-b-0"
							>
								{Array.from({ length: 7 }, (_, i) => addDays(w, i)).map(
									(day) => {
										const offMonth = day.getMonth() !== cursor.getMonth();
										const key = dayKey(day);
										const events = byDay.get(key) ?? [];
										// With journal entries, the day number moves into the first
										// entry's chip rather than taking a row of its own.
										const hasJournal =
											(journalByDay.get(key)?.length ?? 0) > 0;
										const dayNumber = (
											<span
												className={cn(
													"text-muted-foreground text-xs font-normal",
													offMonth && "opacity-50",
												)}
											>
												{day.getDate()}
											</span>
										);
										return (
											<ScrollableDayCell
												key={key}
												{...dayDropProps(dnd, day)}
												{...rangeDrag.dayProps(key)}
												label={`Add plan on ${day.toLocaleDateString(LOCALE)}`}
												onSelect={() => {
													if (rangeDrag.shouldIgnoreClick()) return;
													setPlanTarget({ day });
												}}
												className={cn(
													"border-r last:border-r-0",
													offMonth &&
														"bg-[color-mix(in_oklab,var(--muted)_30%,var(--card))]",
													key === dayKey(new Date()) &&
														"ring-muted-foreground/25 rounded-sm ring-2 ring-inset",
													rangeDrag.inRange(key) && "bg-primary/10",
												)}
											>
												{!hasJournal && (
													<div className="px-1 pt-1 pb-0.5 text-right leading-none">
														{dayNumber}
													</div>
												)}
										<div
											className={cn(
												"flex min-h-0 flex-1 flex-col p-1",
												!hasJournal && "pt-0",
											)}
										>
											<DayJournal
												day={day}
												byDay={journalByDay}
												kinds={journalKinds}
												dayLabel={dayNumber}
												onEdit={(entry: JournalEntry) =>
													setJournalTarget({ day, entry })
												}
											/>
											<div className="mt-2 flex flex-col gap-1">
														<DayRaces
															day={day}
															byDay={racesByDay}
															activitiesByDay={byDay}
														/>
														{events.map((a) => (
															<DayEvent
																key={a.id}
																a={a}
																isRace={
																	(racesByDay.get(dayKey(day))?.length ?? 0) > 0
																}
															/>
														))}
													</div>
													<DayPlans
														day={day}
														byDay={dayPlansByDay}
														onEdit={(plan: DayPlan) =>
															setPlanTarget({ day, plan })
														}
													/>
												</div>
											</ScrollableDayCell>
										);
									},
								)}
							</div>
						))}
					</div>
				</div>

				{/* Week totals */}
				<div className="bg-muted/30 hidden w-44 flex-col border-l md:flex">
					<div className="text-muted-foreground flex h-9 items-center justify-center border-b text-[11px] font-semibold tracking-wide uppercase">
						Week totals
					</div>

					<div className="flex min-h-0 flex-1 flex-col">
						{weeks.map((w) => {
							const week = toIsoWeek(w);
							const t = totalsByWeekStart.get(dayKey(w));
							return (
								<ScrollableDayCell
									key={dayKey(w)}
									label={`Edit note for ${week}`}
									onSelect={() => setNoteWeek(week)}
									className="min-h-0 flex-1 border-b last:border-b-0"
									contentClassName="gap-1 p-2"
								>
									<div className="flex items-start gap-1.5">
										<categoryIcon.running
											size={12}
											className="mt-0.5 shrink-0"
											style={{ color: categoryColor.running }}
										/>
										<div className="min-w-0 leading-tight whitespace-nowrap">
											<div className="text-xs">
												<span
													className={cn(
														"font-semibold",
														!t?.runKm && "text-muted-foreground font-normal",
													)}
												>
													{(t?.runKm ?? 0).toFixed(1)} km
												</span>
												<span className="text-muted-foreground font-normal">
													{" · "}
													{Math.round(t?.runVert ?? 0)} m
												</span>
											</div>
											<div className="text-muted-foreground text-[11px]">
												{(t?.runH ?? 0).toFixed(1)} h
												{(z2ByWeek.get(week) ?? 0) > 0 && (
													<> · Z2 {fmtDuration(z2ByWeek.get(week) ?? 0)}</>
												)}
											</div>
										</div>
									</div>
									<TotalRow
										category="climbing"
										value={`${(t?.climbH ?? 0).toFixed(1)} h`}
										zero={!t?.climbH}
									/>
									<TotalRow
										category="strength"
										value={`${(t?.weightsH ?? 0).toFixed(1)} h`}
										zero={!t?.weightsH}
									/>
									<WeekNotePreview note={noteByWeek.get(week)} />
									<WeekObjectives
										objectives={objectivesByWeek.get(week) ?? []}
										activities={activitiesByWeek.get(week) ?? []}
										onAdd={() => setObjectiveTarget({ week })}
										onEdit={(objective) =>
											setObjectiveTarget({ week, objective })
										}
									/>
								</ScrollableDayCell>
							);
						})}
					</div>
				</div>
			</div>

			{isLoading && (
				<p className="text-muted-foreground text-sm">Loading activities…</p>
			)}
		</div>
	);
}
