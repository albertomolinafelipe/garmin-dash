// Round, evenly spaced axis ticks. Recharts splits an arbitrary domain evenly,
// and once the labels are rounded the steps read as uneven (1.21, 1.26, 1.30).
// Snapping the domain to multiples of a round step keeps every label exact.

// Steps are 1, 2, 2.5 or 5 times a power of ten.
const STEP_MULTIPLES = [1, 2, 2.5, 5, 10];

/**
 * Ticks covering [lo, hi] with about `count` intervals, starting and ending on
 * a tick, plus the decimals needed to print the step exactly.
 */
export function niceTicks(
	lo: number,
	hi: number,
	count = 4,
): { ticks: number[]; domain: [number, number]; decimals: number } {
	if (!Number.isFinite(lo) || !Number.isFinite(hi))
		return { ticks: [0, 1], domain: [0, 1], decimals: 0 };
	if (hi < lo) [lo, hi] = [hi, lo];
	// A flat series still needs some range to draw.
	if (hi === lo) {
		const pad = Math.abs(lo) * 0.05 || 1;
		lo -= pad;
		hi += pad;
	}
	const raw = (hi - lo) / count;
	const magnitude = 10 ** Math.floor(Math.log10(raw));
	const multiple = STEP_MULTIPLES.find((m) => m * magnitude >= raw) ?? 10;
	const step = multiple * magnitude;
	// Decimals the step needs: those of its power of ten, plus one for 2.5.
	// Values are rounded to them too, so float error never prints 1.2000000002.
	const decimals =
		Math.max(0, -Math.round(Math.log10(magnitude))) + (multiple === 2.5 ? 1 : 0);
	const fix = (v: number) => Number(v.toFixed(decimals));
	const start = fix(Math.floor(lo / step + 1e-9) * step);
	const end = fix(Math.ceil(hi / step - 1e-9) * step);
	const ticks: number[] = [];
	for (let v = start; v <= end + step / 2; v = fix(v + step)) ticks.push(v);
	return { ticks, domain: [start, end], decimals };
}
