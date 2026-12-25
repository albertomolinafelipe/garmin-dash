import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { DayPlans } from "./day-plans";
import type { DayPlan } from "./model";

afterEach(cleanup);

it("distinguishes coach suggestions without changing the editable note", async () => {
	const athlete: DayPlan = {
		id: 1,
		date: "2026-12-24",
		note: "Easy run",
		sport: "running",
		source: "athlete",
	};
	const coach: DayPlan = { ...athlete, id: 2, source: "coach" };
	const onEdit = vi.fn();
	render(
		<DayPlans
			day={new Date(2026, 11, 24)}
			byDay={new Map([[athlete.date, [athlete, coach]]])}
			onEdit={onEdit}
		/>,
	);
	expect(
		screen.getByRole("button", { name: "Easy run" }).parentElement,
	).not.toHaveClass("border-plan/70");
	const suggestion = screen.getByRole("button", {
		name: "Coach suggestion: Easy run",
	});
	expect(suggestion.parentElement).toHaveClass("border-plan/70");
	expect(suggestion).toHaveTextContent(/^Easy run$/);
	await userEvent.setup().click(suggestion);
	expect(onEdit).toHaveBeenCalledWith(coach);
});

it("displays the targets when there is no note, including zero ascent", () => {
	const plan: DayPlan = {
		id: 1,
		date: "2026-12-24",
		source: "coach",
		sport: "running",
		note: null,
		effort: 2,
		duration_min: 45,
		distance_m: 8500,
		elevation_gain_m: 0,
	};
	render(
		<DayPlans
			day={new Date(2026, 11, 24)}
			byDay={new Map([[plan.date, [plan]]])}
			onEdit={vi.fn()}
		/>,
	);
	expect(
		screen.getByRole("button", {
			name: "Coach suggestion: Effort 2/5 · 45 min · 8.5 km · 0 m+",
		}),
	).toBeInTheDocument();
});
