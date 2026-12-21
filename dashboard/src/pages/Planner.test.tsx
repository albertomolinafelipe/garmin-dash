import {
	cleanup,
	fireEvent,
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
import { addWeeks } from "date-fns";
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
const save = vi.fn(),
	remove = vi.fn(),
	create = vi.fn();
const query = vi.fn(() => ({ data }));
import { Planner } from "./Planner";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
vi.mock("@/graphql/hooks", () => ({
	usePlannerQuery: () => query(),
	useSaveBlockMutation: () => ({ mutate: save }),
	useRemoveBlockMutation: () => ({ mutate: remove }),
	useCreateSeasonMutation: () => ({ mutate: create, reset: vi.fn() }),
	useRacesQuery: () => ({
		data: [
			{ id: 1, date: weeks[today].key, name: "Local trail" },
			{ id: 2, date: key(-1), name: "Past race" },
			{ id: 3, date: key(1), name: "Next race" },
		],
		isLoading: false,
	}),
	useCalendarActivitiesQuery: () => ({ data: { activities: [] } }),
	useInsertRaceMutation: () => ({ isPending: false }),
	useDeleteRaceMutation: () => ({ isPending: false }),
}));
afterEach(cleanup);
function mount(path = "/planner?mode=saved") {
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
	expect(feed.querySelectorAll("[data-week]")).toHaveLength(15);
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
	).toContain("Local trail");
	expect(panel.queryByLabelText("Season details")).not.toBeInTheDocument();
	await user.click(panel.getByText("New race"));
	expect(screen.getByRole("dialog")).toHaveTextContent(
		"This saves the race to your calendar.",
	);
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
	expect(panel.getByText("Base · Recovery week")).toBeInTheDocument();
	expect(feed.querySelector("[aria-current=date]")).toHaveTextContent(
		"Recovery",
	);
	await user.click(panel.getByText("Edit block"));
	expect(screen.getByLabelText("Training period")).toHaveValue("1");
	await user.selectOptions(screen.getByLabelText("Week type " + key(0)), "I");
	await user.click(screen.getByText("Save block"));
	expect(save.mock.calls.at(-1)?.[0]).toMatchObject({
		id: "8",
		create: false,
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
	await user.click(panel.getByText("Edit block"));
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

it("previews mixed weeks by default and isolates edits from saved plans", async () => {
	vi.clearAllMocks();
	mount("/planner");
	expect(screen.getAllByRole("button", { name: /^Jump to W/ })).toHaveLength(
		16,
	);
	const user = userEvent.setup();
	const feed = screen.getByRole("region", { name: "Season calendar" });
	expect(feed.querySelector("[aria-current=date]")).toHaveTextContent("Base");
	expect(within(feed).getAllByText("Goal").length).toBeGreaterThan(1);
	expect(
		feed.querySelector("[aria-current=date]")?.getAttribute("title"),
	).toContain("Local trail");
	expect(screen.queryByRole("button", { name: "Map" })).not.toBeInTheDocument();
	await user.click(screen.getByText("Edit block"));
	await user.selectOptions(screen.getByLabelText("Week type " + key(0)), "S");
	await user.click(screen.getByText("Save block"));
	expect(feed.querySelector("[aria-current=date]")).toHaveTextContent(
		"Specificity",
	);
	await user.click(screen.getByText("Edit block"));
	await user.click(screen.getByText("Remove block"));
	expect(screen.getByText("New block")).toBeInTheDocument();
	expect(feed.querySelector("[aria-current=date]")).toHaveTextContent(
		"Specificity",
	);
	expect(query).not.toHaveBeenCalled();
	expect(save).not.toHaveBeenCalled();
	expect(remove).not.toHaveBeenCalled();
	expect(
		screen.queryByText(/preview plan|view saved plans/i),
	).not.toBeInTheDocument();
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
