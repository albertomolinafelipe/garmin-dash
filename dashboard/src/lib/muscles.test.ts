import { describe, expect, it } from "vitest";

import { muscleLoad, musclesOf, patternOf } from "./muscles";

const catalog = [
	{ name: "Pull ups", categories: ["pull", "bodyweight", "muscle:lats", "muscle:biceps"] },
	{ name: "Plank", categories: ["core", "muscle:abs"] },
	{ name: "Mystery", categories: ["isolation"] },
];

describe("musclesOf / patternOf", () => {
	it("reads muscle tags primary first and the movement pattern", () => {
		expect(musclesOf(catalog[0].categories)).toEqual(["lats", "biceps"]);
		expect(patternOf(["bodyweight", "pull", "muscle:lats"])).toBe("pull");
		expect(patternOf(["trail", "muscle:calves"])).toBe("trail");
		expect(patternOf(["muscle:calves"])).toBeNull();
	});
});

describe("muscleLoad", () => {
	it("weights primary muscles fully and secondaries by half", () => {
		const load = muscleLoad(
			[
				{
					start_time: "2026-11-10T10:00:00Z",
					strength_exercises: [
						{ exercise: "pull ups", sets: 4, reps: 6, weight: null },
						{ exercise: "Plank", sets: null, reps: null, weight: null },
						{ exercise: "Mystery", sets: 2, reps: 10, weight: null },
						{ exercise: "Unknown", sets: 3, reps: 10, weight: null },
					],
				},
				{ start_time: "2026-11-11T10:00:00Z", strength_exercises: null },
			],
			catalog,
		);
		expect(Object.fromEntries(load.sets)).toEqual({ lats: 4, biceps: 2, abs: 1 });
		expect(load.unmapped).toBe(5);
		expect(load.sessions).toBe(1);
	});

	it("skips logs the filter excludes", () => {
		const load = muscleLoad(
			[{ start_time: "2026-01-01", strength_exercises: [{ exercise: "Plank", sets: 3, reps: null, weight: null }] }],
			catalog,
			() => false,
		);
		expect(load.sets.size).toBe(0);
		expect(load.sessions).toBe(0);
	});
});
