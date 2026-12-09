import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StrengthAnnotation } from "./StrengthAnnotation";

vi.mock("@/graphql/hooks", () => ({
	useExercisesQuery: () => ({
		data: {
			exercises: [
				{ name: "Bench press", categories: ["push", "muscle:chest", "muscle:triceps"] },
				{ name: "Pull-up", categories: ["pull", "muscle:lats", "muscle:biceps"] },
			],
		},
	}),
}));

afterEach(cleanup);

const activity = (strength_exercises: unknown = []) => ({
	id: "1",
	feeling: null,
	effort: null,
	strength_exercises,
});

describe("StrengthAnnotation", () => {
	it("adds a picked exercise, focuses its sets, and saves", async () => {
		const user = userEvent.setup();
		const onSave = vi.fn().mockResolvedValue(true);
		render(<StrengthAnnotation activity={activity()} onSave={onSave} />);

		await user.click(screen.getByRole("button", { name: /add exercise/i }));
		await user.type(screen.getByPlaceholderText("Search exercises…"), "lats");
		// Search matches muscles too; groups are headed by movement pattern.
		expect(screen.getByText("Pull")).toBeInTheDocument();
		await user.click(screen.getByRole("option", { name: /pull-up/i }));

		const row = within(screen.getByRole("list", { name: "Exercises" })).getByRole("listitem");
		expect(row).toHaveTextContent("Pull-up");
		expect(row).not.toHaveTextContent("Lats");
		expect(screen.getByLabelText("sets for Pull-up")).toHaveFocus();
		expect(onSave).toHaveBeenLastCalledWith({
			strength_exercises: [{ exercise: "Pull-up", sets: null, reps: null, weight: null }],
		});
	});

	it("uses a typed name that is not in the catalog", async () => {
		const user = userEvent.setup();
		const onSave = vi.fn().mockResolvedValue(true);
		render(<StrengthAnnotation activity={activity()} onSave={onSave} />);

		await user.click(screen.getByRole("button", { name: /add exercise/i }));
		await user.type(screen.getByPlaceholderText("Search exercises…"), "Dips");
		await user.click(screen.getByRole("option", { name: /use “dips”/i }));

		expect(screen.getByRole("list", { name: "Exercises" })).toHaveTextContent("Dips");
	});

	it("walks fields with Enter and opens the picker after the last weight", async () => {
		const user = userEvent.setup();
		const onSave = vi.fn().mockResolvedValue(true);
		render(
			<StrengthAnnotation
				activity={activity([{ exercise: "Bench press", sets: null, reps: null, weight: null }])}
				onSave={onSave}
			/>,
		);

		await user.click(screen.getByLabelText("sets for Bench press"));
		await user.keyboard("3{Enter}8{Enter}60{Enter}");

		expect(onSave).toHaveBeenLastCalledWith({
			strength_exercises: [{ exercise: "Bench press", sets: 3, reps: 8, weight: 60 }],
		});
		expect(screen.getByPlaceholderText("Search exercises…")).toBeInTheDocument();
	});

	it("removes a row and saves", async () => {
		const user = userEvent.setup();
		const onSave = vi.fn().mockResolvedValue(true);
		render(
			<StrengthAnnotation
				activity={activity([{ exercise: "Bench press", sets: 3, reps: 8, weight: 60 }])}
				onSave={onSave}
			/>,
		);

		await user.click(screen.getByRole("button", { name: "Remove Bench press" }));

		expect(screen.queryByRole("list", { name: "Exercises" })).not.toBeInTheDocument();
		expect(onSave).toHaveBeenLastCalledWith({ strength_exercises: [] });
	});
});
