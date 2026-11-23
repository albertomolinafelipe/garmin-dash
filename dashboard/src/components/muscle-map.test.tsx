import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MuscleMap, toBodyValues } from "./muscle-map";

afterEach(cleanup);

describe("toBodyValues", () => {
	it("scores muscles relative to the top one and fans upper back out", () => {
		const { values, owner } = toBodyValues(
			new Map([
				["lats", 4],
				["upper-back", 2],
				["hip-flexors", 1],
			]),
		);
		expect(values).toEqual({
			LATS: { score: 100, sets: 4 },
			TRAPEZIUS: { score: 50, sets: 2 },
			RHOMBOIDS: { score: 50, sets: 2 },
		});
		expect(owner.RHOMBOIDS).toBe("upper-back");
	});
});

describe("MuscleMap", () => {
	it("ranks worked muscles and notes what the body cannot show", () => {
		render(
			<MuscleMap
				load={{
					sets: new Map([
						["biceps", 2],
						["lats", 4],
						["hip-flexors", 1],
					]),
					unmapped: 3,
					sessions: 1,
				}}
			/>,
		);
		const items = within(screen.getByRole("list", { name: "Sets per muscle" })).getAllByRole("listitem");
		expect(items.map((li) => li.textContent)).toEqual(["Lats4", "Biceps2", "Hip flexors1"]);
		expect(screen.getByText(/3 sets from exercises without muscle tags/)).toBeTruthy();
		expect(screen.getByText(/Hip flexors not drawn on the body/)).toBeTruthy();
	});

	it("explains an empty map", () => {
		render(<MuscleMap load={{ sets: new Map(), unmapped: 0, sessions: 0 }} />);
		expect(screen.getByText("Log exercises to see the muscles worked.")).toBeTruthy();
	});
});
