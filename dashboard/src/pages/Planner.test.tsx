import { toIsoWeek } from "@/lib/plans";
import {
	cleanup,
	fireEvent,
	waitFor,
	render,
	screen,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import {
	buildPlanner,
	monday,
	blockVariables,
} from "@/components/planner/model";
import { addWeeks, addMonths, format, parseISO } from "date-fns";
const key = (n: number) => monday(addWeeks(new Date(), n));
const data = {
	training_periods: [
		{ id: 1, name: "Base" },
		{ id: 2, name: "Competition" },
	],
	training_weeks: [
		{ start_week: key(0), week_type: "R" },
		{ start_week: key(1), week_type: "B" },
		{ start_week: key(12), week_type: "I" },
	],
	seasons: [
		{
			id: 1,
			name: "Sierra ultra",
			start_week: key(-1),
			end_week: key(5),
			training_blocks: [
				{
					id: 8,
					name: "Aerobic base",
					period_id: 1,
					start_week: key(-1),
					end_week: key(1),
					intention: "Consistency",
				},
				{
					id: 9,
					name: "Trail endurance",
					period_id: 2,
					start_week: key(3),
					end_week: key(4),
					intention: null,
				},
			],
		},
		{
			id: 2,
			name: "City marathon",
			start_week: key(12),
			end_week: key(19),
			training_blocks: [],
		},
	],
};
const model = buildPlanner(data);
const { weeks, seasons, months } = model;
const today = model.initial!.index;
const objectiveQuery = vi.fn(() => ({
	data: [] as {
		week: string;
		metric: string;
		sport: string;
		target: number;
		planner_managed: boolean | null;
	}[],
}));
const updateRace = vi.fn();
const removeSeason = vi.fn();
const save = vi.fn(),
	remove = vi.fn(),
	create = vi.fn();
const query = vi.fn(() => ({ data }));
import { Planner } from "./Planner";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
vi.mock("@/graphql/hooks", () => ({
	usePlannerQuery: () => query(),
	useWeekObjectivesQuery: () => objectiveQuery(),
	useSaveBlockMutation: () => ({ mutate: save }),
	useRemoveBlockMutation: () => ({ mutate: remove }),
	useRemoveSeasonMutation: () => ({ mutate: removeSeason, isPending: false }),
	useCreateSeasonMutation: () => ({ mutate: create, reset: vi.fn() }),
	useRacesQuery: () => ({
		data: [
			{ id: 1, date: weeks[today].key, name: "Local trail", priority: "A" },
			{ id: 2, date: key(-1), name: "Past race" },
			{ id: 3, date: key(1), name: "Next race" },
		],
		isLoading: false,
	}),
	useCalendarActivitiesQuery: () => ({
		data: {
			activities: [
				[-1, "running", 5000],
				[0, "trail_running", 6000],
				[0, "running", 2500],
				[0, "cycling", 42000],
				[0, "strength_training", 0, 2400],
				[-1, "yoga", 0, 1800],
				[1, "running", 10000],
			].map(([offset, activity_type, distance_m, duration_s]) => ({
				duration_s,
				start_time: key(Number(offset)) + "T00:00:00",
				activity_type,
				distance_m,
				elevation_gain_m: Number(distance_m) / 10,
			})),
		},
	}),
	useInsertRaceMutation: () => ({ isPending: false }),
	useUpdateRaceMutation: () => ({ isPending: false, mutate: updateRace }),
	useDeleteRaceMutation: () => ({ isPending: false }),
}));
afterEach(() => {
	cleanup();
	objectiveQuery.mockReset();
});
function mount(path = "/planner") {
	render(
		<QueryClientProvider client={new QueryClient()}>
			<MemoryRouter initialEntries={[path]}>
				<Planner />
			</MemoryRouter>
		</QueryClientProvider>,
	);
}
function setup() {
	mount();
	return {
		user: userEvent.setup(),
		feed: screen.getByRole("region", { name: "Season calendar" }),
		panel: within(screen.getByRole("complementary")),
	};
}
it("starts at the oldest plan and follows the visible season", async () => {
	const { user, feed, panel } = setup();
	expect(panel.getByText("Sierra ultra")).toBeInTheDocument();
	expect(feed.querySelector("[aria-current=date]")).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	expect(within(feed).queryByText("Sierra ultra")).not.toBeInTheDocument();
	expect(weeks[0].key).toBe(key(-1));
	expect(seasons).toHaveLength(2);
	const rows = feed.querySelectorAll("section");
	expect(rows).toHaveLength(new Set(months.map((m) => m.name)).size);
	const future = feed.querySelector(`[data-week="${seasons[1].start}"]`)!;
	expect(future).toHaveClass("border-dashed");
	expect(future.querySelector(".rounded-full")).toBeNull();
	Object.defineProperty(rows[rows.length - 1], "offsetHeight", { value: 120 });
	fireEvent.scroll(feed);
	expect(panel.getByText("City marathon")).toBeInTheDocument();
	await user.click(panel.getByLabelText("Go back one season"));
	expect(panel.getByText("Sierra ultra")).toBeInTheDocument();
	await user.click(panel.getByLabelText("Go forward one season"));
	expect(panel.getByText("City marathon")).toBeInTheDocument();
	expect(screen.queryByText("Today")).not.toBeInTheDocument();
	expect(months[0].items[0].index).toBe(seasons[0].start);
	expect(feed.querySelector("button")).toHaveTextContent("Aerobic base");
	expect(feed.querySelectorAll("[data-week]")[0]).toHaveAttribute(
		"data-date",
		key(-1),
	);
});
it("saves new blocks and keeps the editor within the season", async () => {
	const { user, panel } = setup();
	await user.click(panel.getAllByText("Unassigned")[0]);
	await user.click(panel.getByText("New block"));
	await user.type(screen.getByLabelText("Block name"), "Travel");
	const end = screen.getByLabelText("End week");
	expect(within(end).getAllByRole("option")).toHaveLength(7);
	await user.selectOptions(end, String(today + 3));
	expect(screen.getByRole("alert")).toHaveTextContent(
		"Overlaps Trail endurance",
	);
	await user.selectOptions(end, String(today + 2));
	await user.click(screen.getByText("Save block"));
	expect(save.mock.calls.at(-1)?.[0]).toMatchObject({
		create: true,
		block: {
			name: "Travel",
			season_id: "1",
			start_week: key(2),
			end_week: key(2),
		},
		weeks: [],
		clear: [],
	});
});

it("marks calendar races and opens the race form under the block without a tab switcher", async () => {
	const { user, panel, feed } = setup();
	expect(
		feed.querySelector("[aria-current=date]")?.getAttribute("title"),
	).toContain("A · Local trail");
	expect(panel.queryByLabelText("Season details")).not.toBeInTheDocument();
	await user.click(panel.getByText("New race"));
	expect(screen.getByRole("dialog")).toHaveTextContent(
		"This saves the race to your calendar.",
	);
	const priority = screen.getByRole("combobox", { name: "Priority" });
	expect(priority).toHaveTextContent("Unassigned");
	await user.click(priority);
	await user.click(screen.getByRole("option", { name: /C · Training race/ }));
	expect(priority).toHaveTextContent("C · Training race");
});

it("changes and clears the priority of existing races without editing other fields", async () => {
	const { user, panel } = setup();
	const current = panel.getByRole("combobox", {
		name: "Priority for Local trail",
	});
	expect(current).toHaveTextContent("A");
	await user.click(current);
	await user.click(screen.getByRole("option", { name: "Unassigned" }));
	expect(updateRace.mock.calls.at(-1)?.[0]).toEqual({
		id: 1,
		set: { priority: null },
	});
	await user.click(
		panel.getByRole("combobox", { name: "Priority for Next race" }),
	);
	await user.click(screen.getByRole("option", { name: /B · Tune-up/ }));
	expect(updateRace.mock.calls.at(-1)?.[0]).toEqual({
		id: 3,
		set: { priority: "B" },
	});
});

it("uses a coloured rail for the active plan only", () => {
	const { feed, panel } = setup();
	const current = feed.querySelector<HTMLElement>("[aria-current=date]")!;
	expect(current).not.toHaveClass("ring-2");
	expect(current.style.borderLeftWidth).toBe("5px");
	expect(current.style.borderColor).toBe("var(--dragonGray2)");
	const square = panel.getByTitle(/Recovery week · Aerobic base/);
	expect(square.querySelector("svg")).toBeInTheDocument();
	expect(square.style.borderColor).toBe(current.style.borderColor);
	expect(
		feed.querySelector<HTMLElement>(`[data-week="${seasons[1].start}"]`)?.style
			.borderLeftWidth,
	).toBe("");
	expect(panel.queryByLabelText("Week colours")).not.toBeInTheDocument();
});

it("changes a recovery week without changing its Base period or sibling weeks", async () => {
	const { user, panel, feed } = setup();
	expect(
		within(panel.getByText("· R B").parentElement!).getByText("Base"),
	).toBeInTheDocument();
	expect(panel.getByText("Consistency")).toBeInTheDocument();
	expect(feed.querySelector("[aria-current=date]")).toHaveTextContent(
		"Recovery",
	);
	await user.click(panel.getByRole("button", { name: "Edit block" }));
	expect(screen.getByLabelText("Training period")).toHaveValue("1");
	const cell = (i: number) =>
		screen.getByLabelText("Mobility " + weeks[today + i].number);
	await user.type(cell(-1), "10");
	await user.type(cell(0), "25");
	await user.selectOptions(screen.getByLabelText("Start week"), String(today));
	expect(cell(0)).toHaveValue(25);
	await user.selectOptions(
		screen.getByLabelText("Start week"),
		String(today - 1),
	);
	await user.clear(cell(-1));
	await user.selectOptions(screen.getByLabelText("Week type " + key(0)), "I");
	expect(
		within(screen.getByRole("dialog")).getByText("·-I-B"),
	).toBeInTheDocument();
	await user.click(screen.getByText("Save block"));
	expect(save.mock.calls.at(-1)?.[0]).toMatchObject({
		id: "8",
		create: false,
		targets: [{ sport: "mobility", target: 1500 }],
		changes: { period_id: "1", intention: "Consistency" },
		weeks: [{ start_week: key(0), week_type: "I" }],
		clear: [],
	});
});
it("only clears explicitly unassigned dates within the resized block", () => {
	expect(
		blockVariables({ ...model.blocks[0], end: today }, weeks, {
			[key(0)]: "",
			[key(1)]: "G",
		}),
	).toMatchObject({ weeks: [], clear: [key(0)] });
});
it("removes just the block, not calendar assignments", async () => {
	const { user, panel } = setup();
	await user.click(panel.getByRole("button", { name: "Edit block" }));
	await user.click(screen.getByText("Remove block"));
	expect(remove.mock.calls.at(-1)?.[0]).toEqual({ id: "8" });
});
it("creates the first season without sample content", async () => {
	query.mockReturnValueOnce({ data: { ...data, seasons: [] } });
	mount();
	const user = userEvent.setup();
	await user.click(screen.getByText("New season"));
	await user.type(screen.getByLabelText("Season name"), "Mountain");
	await user.click(screen.getByText("Create season"));
	expect(create.mock.calls.at(-1)?.[0]).toEqual({
		season: { name: "Mountain", start_week: key(0), end_week: key(11) },
	});
});

it("keeps this week shaded independently of selection and mutes past laurels", async () => {
	const { feed, user } = setup();
	const current = feed.querySelector("[aria-current=date]");
	const past = feed.querySelector('[data-date="' + key(-1) + '"]')!;
	const next = feed.querySelector('[data-date="' + key(1) + '"]')!;
	expect(past.querySelector("svg")).toHaveClass("grayscale");
	expect(next.querySelector("svg")).toHaveClass("text-race");
	await user.click(next);
	expect(next).toHaveAttribute("aria-pressed", "true");
	expect(next).not.toHaveClass("bg-calendar-day");
	expect(next).toHaveClass("bg-muted");
	expect(next).not.toHaveClass("ring-2");
	expect(current).toHaveClass("bg-calendar-day");
});

it("selects a whole ISO week even when it crosses New Year", async () => {
	const { WeekPicker } = await import("@/components/planner/week-picker");
	const change = vi.fn();
	const user = userEvent.setup();
	render(
		<WeekPicker label="First week" value="2025-12-22" onChange={change} />,
	);
	await user.click(screen.getByRole("button", { name: /First week:/ }));
	await user.click(
		screen.getByRole("button", { name: "W01 · 29 Dec – 4 Jan 2026" }),
	);
	expect(change).toHaveBeenCalledWith("2025-12-29");
	expect(screen.queryByRole("grid")).not.toBeInTheDocument();
});

it("centres the timeline marker on each selected week within a block", async () => {
	const { user, panel } = setup();
	await user.click(panel.getByTitle(/No week type · Aerobic base/));
	const row = panel
		.getByTitle("Aerobic base · Base")
		.closest('[role="group"]')!;
	const markers = row.parentElement!.querySelectorAll("span[aria-hidden=true]");
	expect(markers).toHaveLength(1);
	const line = markers[0];
	expect(line.parentElement).toHaveClass(
		"absolute",
		"inset-y-0",
		"pointer-events-none",
	);
	expect(line).toHaveClass("justify-self-center");
	expect(line).toHaveStyle({ gridColumn: "1" });
	await user.click(panel.getByTitle(/Recovery week · Aerobic base/));
	expect(line).toHaveStyle({ gridColumn: "2" });
});

function mockTargets() {
	const targets = [32, 36, 40, 44, 48, 52, 56].flatMap((km, i) =>
		[
			{ sport: "running", metric: "distance", target: km * 1000 },
			{ sport: "running", metric: "elevation", target: 600 + i * 150 },
			{ sport: "strength", metric: "duration", target: 90 * 60 },
			{ sport: "mobility", metric: "duration", target: 45 * 60 },
		].map((cell) => ({
			...cell,
			week: toIsoWeek(parseISO(key(i - 1))),
			planner_managed: true,
		})),
	);
	objectiveQuery.mockReturnValue({ data: targets });
}

it("plots recorded running km through this week and only objectives thereafter", async () => {
	mockTargets();
	mount();
	const chart = within(screen.getByRole("region", { name: "Running load" }));
	const bars = chart.getAllByRole("button");
	expect(bars).toHaveLength(7);
	expect(bars[0]).toHaveAccessibleName(/Actual 5 km · Objective 32 km/);
	expect(bars[1]).toHaveAccessibleName(
		/Actual 8.5 km · Objective 36 km · Actual 850 m · Objective 750 m/,
	);
	expect(bars[2]).toHaveAccessibleName(
		/^W\d+ · Objective 40 km · Objective 900 m$/,
	);
	for (const index of [1, 2, 5]) {
		const actuals = bars[index].querySelectorAll(
			".inset-ring-current.bg-linear-to-b",
		);
		expect(actuals).toHaveLength(index === 1 ? 2 : 0);
		for (const metric of ["distance", "elevation"])
			expect(
				bars[index].querySelector('[data-objective="' + metric + '"]'),
			).toHaveClass(metric === "distance" ? "size-1.5" : "h-0.5");
	}
	const lines = screen
		.getByRole("region", { name: "Running load" })
		.querySelectorAll("svg line");
	expect(lines).toHaveLength(bars.length - 1);
	await userEvent.click(bars[2]);
	expect(bars[2]).toHaveAttribute("aria-pressed", "true");
	await userEvent.click(screen.getByLabelText("Go forward one season"));
	expect(
		chart.queryByRole("button", { name: /Actual/ }),
	).not.toBeInTheDocument();
});

it("fills gaps through twelve months ahead without extending the season", async () => {
	const { feed, user, panel } = setup();
	const horizon = monday(addMonths(new Date(), 12));
	const cards = feed.querySelectorAll("[data-date]");
	expect(cards[cards.length - 1]).toHaveAttribute("data-date", horizon);
	expect(feed.querySelector(`[data-date="${key(8)}"]`)).toHaveClass(
		"border-dashed",
	);
	expect(panel.getAllByRole("button", { name: /^Jump to W/ })).toHaveLength(7);
	await user.click(cards[cards.length - 1]);
	expect(screen.getByRole("button", { name: /First week:/ })).toHaveTextContent(
		format(parseISO(horizon), "'W'II · d MMM"),
	);
	await user.click(screen.getByText("Cancel"));
	expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("saves targets edited with keyboard, row fill and week copy", async () => {
	vi.clearAllMocks();
	mockTargets();
	mount();
	const user = userEvent.setup();
	await user.click(screen.getByRole("button", { name: "Edit block" }));
	const grid = within(screen.getByRole("dialog"));
	const [first, second, third] = grid.getAllByLabelText(/^Distance W/);
	await user.clear(first);
	await user.type(first, "42.5");
	await user.keyboard("{ArrowRight}");
	expect(second).toHaveFocus();
	await user.click(grid.getByLabelText("Fill Distance from first week"));
	expect(third).toHaveValue(42.5);
	const strength = grid.getAllByLabelText(/^Strength W/);
	await user.clear(strength[0]);
	await user.type(strength[0], "65");
	await user.click(grid.getAllByLabelText(/Copy previous week/)[0]);
	expect(strength[1]).toHaveValue(65);
	await user.clear(grid.getAllByLabelText(/^Mobility W/)[1]);
	await user.click(grid.getByText("Save block"));
	expect(save.mock.calls.at(-1)?.[0]).toMatchObject({
		targets: expect.arrayContaining([
			expect.objectContaining({
				week: toIsoWeek(new Date()),
				sport: "running",
				target: 42500,
			}),
			expect.objectContaining({
				week: toIsoWeek(new Date()),
				sport: "strength",
				target: 3900,
			}),
		]),
		clearTargets: [{ sport: { _eq: "mobility" } }],
	});
});

it("shows strength and historical yoga in weekly progress without a second chart", async () => {
	mockTargets();
	mount();
	expect(
		screen.queryByRole("region", { name: "Strength and mobility load" }),
	).not.toBeInTheDocument();
	expect(screen.getByLabelText("Weekly progress")).toHaveTextContent(
		"40 / 90 min",
	);
	const chart = within(screen.getByRole("region", { name: "Running load" }));
	await userEvent.click(chart.getAllByRole("button")[0]);
	expect(screen.getByLabelText("Weekly progress")).toHaveTextContent(
		"30 / 45 min",
	);
});

it("sends only changed planner cells in base units and locks standalone Calendar values", async () => {
	vi.clearAllMocks();
	const week = toIsoWeek(new Date());
	objectiveQuery.mockReturnValue({
		data: [
			{
				week,
				sport: "running",
				metric: "distance",
				target: 20000,
				planner_managed: null,
			},
			{
				week,
				sport: "running",
				metric: "elevation",
				target: 650,
				planner_managed: true,
			},
		],
	});
	const { user, panel } = setup();
	await user.click(panel.getByRole("button", { name: "Edit block" }));
	const dialog = within(screen.getByRole("dialog"));
	const cell = (label: string) =>
		dialog.getByLabelText(label + " " + weeks[today].number);
	expect(cell("Distance")).toHaveValue(20);
	expect(cell("Distance")).toHaveAttribute("readonly");
	await user.clear(cell("Elevation"));
	await user.type(cell("Mobility"), "35");
	await user.type(cell("Strength"), "0");
	expect(dialog.getByText("Save block")).toBeDisabled();
	await user.clear(cell("Strength"));
	await user.click(dialog.getByText("Save block"));
	expect(save.mock.calls.at(-1)?.[0]).toMatchObject({
		targets: [
			{
				week,
				sport: "mobility",
				metric: "duration",
				target: 2100,
				planner_managed: true,
			},
		],
		clearTargets: [
			{
				week: { _eq: week },
				sport: { _eq: "running" },
				metric: { _eq: "elevation" },
			},
		],
	});
});

it("requires a second press to delete the selected season and its blocks", async () => {
	const { user, panel } = setup();
	const button = panel.getByRole("button", {
		name: /Delete season Sierra ultra/,
	});
	await user.click(button);
	expect(removeSeason).not.toHaveBeenCalled();
	await user.keyboard("{Escape}");
	expect(button).toHaveAccessibleName(/Delete season Sierra ultra/);
	await user.click(
		panel.getByRole("button", { name: "Go forward one season" }),
	);
	const next = panel.getByRole("button", {
		name: /Delete season City marathon/,
	});
	await user.click(next);
	expect(removeSeason).not.toHaveBeenCalled();
	expect(next).toHaveAccessibleName(/Confirm: delete season city marathon/);
	const clock = vi
		.spyOn(performance, "now")
		.mockReturnValue(performance.now() + 500);
	try {
		await user.click(next);
	} finally {
		clock.mockRestore();
	}
	expect(removeSeason).toHaveBeenCalledTimes(1);
	expect(removeSeason.mock.calls[0][0]).toEqual({ id: "2" });
});

it("highlights only the earliest unfinished season, including between seasons", () => {
	const highlighted = (offset: number) =>
		buildPlanner(data, parseISO(key(offset))).seasons.map((s) => s.highlighted);
	expect(highlighted(-3)).toEqual([true, false]);
	expect(highlighted(5)).toEqual([true, false]);
	expect(highlighted(6)).toEqual([false, true]);
	expect(highlighted(20)).toEqual([false, false]);
});

it("keeps the first upcoming season's colored rails solid", () => {
	query.mockReturnValueOnce({ data: { ...data, seasons: [data.seasons[1]] } });
	const { feed } = setup();
	const first = feed.querySelector('[data-week="0"]');
	expect(first).not.toHaveClass("border-dashed");
	expect(first).toHaveStyle({ borderLeftWidth: "5px" });
});

it("slides the timeline and chart one week at a time and follows calendar selections", async () => {
	const long = {
		...data.seasons[0],
		end_week: key(23),
		training_blocks: [
			{ ...data.seasons[0].training_blocks[0], end_week: key(23) },
		],
	};
	query.mockReturnValueOnce({ data: { ...data, seasons: [long] } });
	const { user, panel, feed } = setup();
	const chart = within(panel.getByLabelText("Running load"));
	const previous = panel.getByLabelText("Previous timeline week");
	const next = panel.getByLabelText("Next timeline week");
	expect(panel.getByText("25 weeks").parentElement).toContainElement(next);
	expect(previous).toBeDisabled();
	expect(panel.getAllByLabelText(/^Jump to W/)).toHaveLength(20);
	expect(chart.getAllByRole("button")).toHaveLength(20);
	await user.click(next);
	expect(next).toBeEnabled();
	expect(panel.getByText("Weeks 2–21 of 25")).toBeInTheDocument();
	expect(panel.getAllByLabelText(/^Jump to W/)).toHaveLength(20);
	expect(panel.getByTitle("Aerobic base · Base")).toBeVisible();
	expect(chart.getAllByRole("button")).toHaveLength(20);
	expect(feed.querySelector('[data-week="1"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await user.click(next);
	expect(panel.getByText("Weeks 3–22 of 25")).toBeInTheDocument();
	expect(feed.querySelector('[data-week="2"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await user.click(previous);
	expect(panel.getByText("Weeks 2–21 of 25")).toBeInTheDocument();
	await user.click(previous);
	expect(panel.getByText("Weeks 1–20 of 25")).toBeInTheDocument();
	await user.click(feed.querySelector('[data-week="24"]')!);
	expect(next).toBeDisabled();
	expect(panel.getByText("Weeks 6–25 of 25")).toBeInTheDocument();
	expect(chart.getAllByRole("button")[19]).toHaveAttribute(
		"aria-pressed",
		"true",
	);
});

it("shows only blocks intersecting the visible timeline", async () => {
	const season = data.seasons[0];
	const first = season.training_blocks[0];
	const last = {
		...season.training_blocks[1],
		start_week: key(24),
		end_week: key(26),
	};
	query.mockReturnValueOnce({
		data: {
			...data,
			seasons: [
				{ ...season, end_week: key(26), training_blocks: [first, last] },
			],
		},
	});
	const { user, panel, feed } = setup();
	const row = (name: string) =>
		within(panel.getByTitle(name).closest<HTMLElement>('[role="group"]')!);
	const early = "Aerobic base · Base",
		late = "Trail endurance · Competition";
	expect(panel.queryByTitle(late)).toBeNull();
	expect(panel.getByTitle(early)).toBeVisible();
	await user.click(feed.querySelector('[data-week="25"]')!);
	expect(row(late).getAllByLabelText(/^Jump to W/)).toHaveLength(1);
	expect(panel.queryByTitle(early)).toBeNull();
	expect(panel.getAllByLabelText(/^Jump to W/)).toHaveLength(20);
});

const storedPhotos = new Map<
	string,
	{ week: string; slot: number; file_id: string }
>();
vi.mock("@/graphql/week-photos", () => ({
	photoOwner: () => "athlete",
	slots: [1, 2, 3],
	photoTypes: ["image/png"],
	listPhotos: async () => Array.from(storedPhotos.values()),
	addPhoto: async (_season: string, week: string, slot: number, file: File) =>
		storedPhotos.set(file.name, { file_id: file.name, week, slot }),
	loadPhoto: async (id: string) => new File(["test"], id),
	removePhoto: async (id: string) => storedPhotos.delete(id),
}));
it("carries photos forward, skips empty weeks and limits each banner to three photos", async () => {
	const { user, panel, feed } = setup();
	const gallery = within(
		await panel.findByRole("region", { name: "Season photos" }),
	);
	const select = (index: number) =>
		user.click(feed.querySelector(`[data-week="${index}"]`)!);
	const upload = (...names: string[]) =>
		user.upload(
			gallery.getByLabelText("Choose weekly photos"),
			names.map((name) => new File(["test"], name, { type: "image/png" })),
		);
	const create = vi.fn((file: File) => `blob:${file.name}`);
	const revoke = vi.fn();
	vi.stubGlobal(
		"URL",
		Object.assign(class extends URL {}, {
			createObjectURL: create,
			revokeObjectURL: revoke,
		}),
	);
	try {
		await select(0);
		await upload("first");
		await gallery.findByRole("presentation");
		await select(3);
		expect(gallery.getByText("1 / 7")).toBeVisible();
		expect(gallery.getByRole("presentation")).toHaveAttribute(
			"src",
			"blob:first",
		);
		await upload("a", "b", "c", "d");
		await waitFor(() => expect(create).toHaveBeenCalledTimes(4));
		expect(gallery.getAllByRole("presentation")).toHaveLength(3);
		expect(gallery.getByText("4 / 7")).toBeVisible();
		await user.click(gallery.getByLabelText("Next season photo"));
		expect(gallery.getByText("1 / 7")).toBeVisible();
		await user.click(gallery.getByLabelText("Previous season photo"));
		expect(gallery.getByText("4 / 7")).toBeVisible();
		await user.click(gallery.getByLabelText("Remove photo 2"));
		const now = vi
			.spyOn(performance, "now")
			.mockReturnValue(performance.now() + 500);
		try {
			await user.click(gallery.getByLabelText("Confirm: remove photo 2"));
		} finally {
			now.mockRestore();
		}
		await waitFor(() => expect(storedPhotos.has("b")).toBe(false));
		await waitFor(() =>
			expect(gallery.getAllByRole("presentation")).toHaveLength(2),
		);
		expect(gallery.getAllByRole("presentation")).toHaveLength(2);
		cleanup();
		expect(revoke).toHaveBeenCalledTimes(create.mock.calls.length);
		storedPhotos.clear();
	} finally {
		vi.unstubAllGlobals();
	}
});
