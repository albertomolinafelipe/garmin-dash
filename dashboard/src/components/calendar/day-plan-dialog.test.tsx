import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { DayPlanDialog } from "./day-plan-dialog";
import type { DayPlan } from "./model";
const insert = vi.fn(),
	update = vi.fn();
vi.mock("@/graphql/hooks", () => ({
	useSportsQuery: () => ({
		data: ["running", "swimming", "strength"].map((value) => ({
			value,
			label: value,
		})),
	}),
	useInsertDayPlanMutation: () => ({ mutateAsync: insert }),
	useUpdateDayPlanMutation: () => ({ mutateAsync: update }),
	useDeleteDayPlanMutation: () => ({}),
}));
afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});
function setup(plan?: DayPlan) {
	const user = userEvent.setup();
	render(
		<QueryClientProvider client={new QueryClient()}>
			<DayPlanDialog
				target={{ day: new Date(2026, 11, 24), plan }}
				onClose={() => {}}
			/>
		</QueryClientProvider>,
	);
	async function choose(name: string) {
		await user.click(screen.getByRole("combobox"));
		await user.click(screen.getByRole("option", { name }));
	}
	return { user, choose };
}
it("creates a structured plan without a note and converts km to metres", async () => {
	const { user, choose } = setup();
	const save = screen.getByRole("button", { name: "Add plan" });
	expect(save).toBeDisabled();
	expect(screen.queryByLabelText("Distance (km)")).toBeNull();
	await choose("running");
	expect(screen.queryByRole("spinbutton")).toBeNull();
	await user.type(screen.getByLabelText(/Perceived effort/), "2");
	await user.type(screen.getByLabelText("Duration (min)"), "45");
	await user.type(screen.getByLabelText("Distance (km)"), "8.5");
	await user.type(screen.getByLabelText("Elevation gain (m)"), "0");
	await user.click(save);
	expect(insert).toHaveBeenCalledWith({
		object: {
			date: "2026-12-24",
			note: null,
			sport: "running",
			effort: 2,
			duration_min: 45,
			distance_m: 8500,
			elevation_gain_m: 0,
		},
	});
});
it("clears incompatible targets and allows clearing effort on edit", async () => {
	const { user, choose } = setup({
		id: 9,
		source: "coach",
		sport: "running",
		date: "2026-12-24",
		note: null,
		effort: 3,
		distance_m: 3000,
		elevation_gain_m: 400,
	});
	expect(screen.getByLabelText("Distance (km)")).toHaveValue("3");
	await choose("swimming");
	expect(screen.queryByLabelText("Elevation gain (m)")).toBeNull();
	expect(screen.getByLabelText("Distance (km)")).toHaveValue("3");
	await choose("strength");
	await user.clear(screen.getByLabelText(/Perceived effort/));
	const save = screen.getByRole("button", { name: "Save" });
	expect(save).toBeDisabled();
	await user.type(screen.getByLabelText("Duration (min)"), "25");
	await user.click(save);
	await waitFor(() =>
		expect(update).toHaveBeenCalledWith({
			id: 9,
			set: {
				note: null,
				sport: "strength",
				effort: null,
				duration_min: 25,
				distance_m: null,
				elevation_gain_m: null,
			},
		}),
	);
});
