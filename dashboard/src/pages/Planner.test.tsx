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
import { today, weeks, seasons, months } from "@/components/planner/preview";
import { Planner } from "./Planner";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
vi.mock("@/graphql/hooks", () => ({
	useRacesQuery: () => ({
		data: [{ id: 1, date: weeks[today].key, name: "Local trail" }],
		isLoading: false,
	}),
	useCalendarActivitiesQuery: () => ({ data: { activities: [] } }),
	useInsertRaceMutation: () => ({ isPending: false }),
	useDeleteRaceMutation: () => ({ isPending: false }),
}));
afterEach(cleanup);
function setup() {
	render(
		<QueryClientProvider client={new QueryClient()}>
			<MemoryRouter>
				<Planner />
			</MemoryRouter>
		</QueryClientProvider>,
	);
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
	expect(weeks[0].key).toBe("2026-12-07");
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
	expect(feed.querySelectorAll("[data-week]")).toHaveLength(today + 53);
});
it("shows edits on the timeline and keeps the editor within the season", async () => {
	const { user, panel } = setup();
	await user.click(panel.getByText("2 unassigned"));
	await user.click(panel.getByText("New block"));
	await user.type(screen.getByLabelText("Block name"), "Travel");
	const end = screen.getByLabelText("End week");
	expect(within(end).getAllByRole("option")).toHaveLength(today + 22);
	await user.selectOptions(end, String(today + 11));
	expect(screen.getByRole("alert")).toHaveTextContent(
		"Overlaps Trail endurance",
	);
	await user.selectOptions(end, String(today + 10));
	await user.click(screen.getByText("Save block"));
	expect(panel.getAllByText("Travel")).toHaveLength(2);
	await user.click(panel.getByText("Edit block"));
	await user.click(screen.getByText("Remove block"));
	expect(screen.queryByText("Travel")).not.toBeInTheDocument();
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
	expect(current.style.borderLeftWidth).toBe("5px");
	expect(current.style.borderColor).toBe("var(--dragonGreen)");
	expect(
		feed.querySelector<HTMLElement>(`[data-week="${seasons[1].start}"]`)?.style
			.borderLeftWidth,
	).toBe("");
	expect(panel.queryByLabelText("Week colours")).not.toBeInTheDocument();
});
