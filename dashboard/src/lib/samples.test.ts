import { describe, expect, it } from "vitest";

import {
	type SamplePoint,
	cumulativeClimb,
	kmMarks,
	rangeStats,
} from "@/lib/samples";

describe("cumulativeClimb", () => {
	it("sums climbs and descents as they happen", () => {
		const { ascent, descent } = cumulativeClimb([100, 110, 120, 115, 105, 130]);
		expect(ascent).toEqual([0, 10, 20, 20, 20, 45]);
		expect(descent).toEqual([0, 0, 0, 5, 15, 15]);
	});

	it("ignores jitter below the threshold", () => {
		const { ascent, descent } = cumulativeClimb([100, 101, 100, 101, 100, 101]);
		expect(ascent.at(-1)).toBe(0);
		expect(descent.at(-1)).toBe(0);
	});

	it("counts a slow climb once it clears the threshold", () => {
		const { ascent } = cumulativeClimb([100, 100.5, 101, 101.5, 102, 102.5, 103]);
		expect(ascent.at(-1)).toBeCloseTo(3);
	});

	it("carries totals across missing altitude", () => {
		const { ascent } = cumulativeClimb([100, null, 110, null]);
		expect(ascent).toEqual([0, 0, 10, 10]);
	});
});

function point(p: Partial<SamplePoint>): SamplePoint {
	return {
		d: 0,
		t: 0,
		hr: null,
		elevation: null,
		grade: null,
		ascent: 0,
		descent: 0,
		...p,
	};
}

describe("rangeStats", () => {
	const points = [
		point({ d: 0, t: 0, hr: 100, elevation: 100, ascent: 0, descent: 0 }),
		point({ d: 1, t: 300, hr: 140, elevation: 150, ascent: 50, descent: 0 }),
		point({ d: 2, t: 900, hr: 160, elevation: 120, ascent: 50, descent: 30 }),
	];

	it("totals the stretch between two points, in either order", () => {
		const forward = rangeStats(points, 0, 2);
		expect(rangeStats(points, 2, 0)).toEqual(forward);
		expect(forward.distanceKm).toBe(2);
		expect(forward.seconds).toBe(900);
		expect(forward.ascent).toBe(50);
		expect(forward.descent).toBe(30);
		expect(forward.elevationChange).toBe(20);
		expect(forward.maxHr).toBe(160);
	});

	it("weights average heart rate by time", () => {
		// 100 bpm for 300 s, 140 bpm for 600 s.
		expect(rangeStats(points, 0, 2).avgHr).toBeCloseTo(380 / 3);
	});

	it("handles a single point and missing heart rate", () => {
		expect(rangeStats(points, 1, 1).avgHr).toBe(140);
		const noHr = rangeStats([point({}), point({ d: 1, t: 60 })], 0, 1);
		expect(noHr.avgHr).toBeNull();
		expect(noHr.maxHr).toBeNull();
		expect(noHr.elevationChange).toBeNull();
	});
});

describe("kmMarks", () => {
	it("marks every whole km inside the activity", () => {
		expect(kmMarks(3.4)).toEqual([1, 2, 3]);
		expect(kmMarks(3)).toEqual([1, 2]);
		expect(kmMarks(0.8)).toEqual([]);
	});

	it("coarsens the spacing on long activities", () => {
		expect(kmMarks(120)).toEqual([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115]);
	});
});
