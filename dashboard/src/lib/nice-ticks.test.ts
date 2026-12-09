import { describe, expect, it } from "vitest";
import { niceTicks } from "./nice-ticks";

describe("niceTicks", () => {
	it("snaps an arbitrary range to round, evenly spaced ticks", () => {
		const { ticks, domain, decimals } = niceTicks(1.2134, 1.3891);
		expect(ticks).toEqual([1.2, 1.25, 1.3, 1.35, 1.4]);
		expect(domain).toEqual([1.2, 1.4]);
		expect(decimals).toBe(2);
	});

	it("uses whole steps for metres", () => {
		const { ticks, decimals } = niceTicks(603, 671);
		expect(ticks).toEqual([600, 620, 640, 660, 680]);
		expect(decimals).toBe(0);
	});

	it("prints a 2.5 step with the extra decimal it needs", () => {
		const { ticks, decimals } = niceTicks(0, 0.1);
		expect(ticks).toEqual([0, 0.025, 0.05, 0.075, 0.1]);
		expect(decimals).toBe(3);
	});

	it("keeps every gap equal", () => {
		const { ticks } = niceTicks(0.987, 1.6321, 5);
		const gaps = ticks.slice(1).map((t, i) => Number((t - ticks[i]).toFixed(9)));
		expect(new Set(gaps).size).toBe(1);
	});

	it("gives a flat series some range", () => {
		const { domain } = niceTicks(1.3, 1.3);
		expect(domain[0]).toBeLessThan(1.3);
		expect(domain[1]).toBeGreaterThan(1.3);
	});
});
