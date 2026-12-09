import { describe, expect, it } from "vitest";
import {
	fmtGap,
	heartbeats,
	metresPerBeat,
	rankEfforts,
	rollingMean,
	summarizeEfforts,
} from "./segment-stats";

const e = (id: number, started_at: string, elapsed_s: number) => ({
	id,
	started_at,
	elapsed_s,
});

const efforts = [
	e(1, "2026-03-01T08:00:00Z", 1500),
	e(2, "2026-01-01T08:00:00Z", 1600),
	e(3, "2026-02-01T08:00:00Z", 1480),
	e(4, "2026-04-01T08:00:00Z", 1480),
];

describe("segment stats", () => {
	it("summarizes PR (earliest on ties), median and date span", () => {
		const summary = summarizeEfforts(efforts);
		expect(summary.count).toBe(4);
		expect(summary.best?.id).toBe(3);
		expect(summary.median).toBe(1490);
		expect(summary.first).toBe("2026-01-01T08:00:00Z");
		expect(summary.last).toBe("2026-04-01T08:00:00Z");
		expect(summarizeEfforts([])).toEqual({
			count: 0,
			best: null,
			median: null,
			first: null,
			last: null,
		});
	});

	it("ranks with shared ranks for ties and gaps to the PR", () => {
		const ranked = rankEfforts(efforts);
		expect(ranked.map((r) => [r.id, r.rank, r.gap])).toEqual([
			[1, 3, 20],
			[2, 4, 120],
			[3, 1, 0],
			[4, 1, 0],
		]);
	});

	it("formats gaps", () => {
		expect(fmtGap(0)).toBe("PR");
		expect(fmtGap(17)).toBe("+0:17");
		expect(fmtGap(125)).toBe("+2:05");
		expect(fmtGap(3725)).toBe("+1:02:05");
	});
});

describe("fitness helpers", () => {
	it("averages over a centred window, narrower at the ends", () => {
		expect(rollingMean([1, 2, 3, 4, 5], 3)).toEqual([1.5, 2, 3, 4, 4.5]);
	});

	it("measures fitness as metres per heartbeat", () => {
		// 3000 m in 15 min at 150 bpm: 2250 beats.
		expect(metresPerBeat({ avg_hr: 150, elapsed_s: 900 }, 3000)).toBeCloseTo(1.333, 3);
		// Same time at a lower HR covers more ground per beat: fitter.
		expect(metresPerBeat({ avg_hr: 140, elapsed_s: 900 }, 3000)).toBeGreaterThan(1.333);
		expect(metresPerBeat({ avg_hr: null, elapsed_s: 900 }, 3000)).toBeNull();
	});

	it("counts heartbeats as average HR times minutes", () => {
		expect(heartbeats({ avg_hr: 150, elapsed_s: 600 })).toBe(1500);
		expect(heartbeats({ avg_hr: null, elapsed_s: 600 })).toBeNull();
	});
});
