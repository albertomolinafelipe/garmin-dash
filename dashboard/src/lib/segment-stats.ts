// Derived numbers for one segment's efforts: PR, median, rank and gap to the
// PR per effort, and the metres-per-heartbeat fitness the chart plots.

export interface EffortLike {
	id: string | number;
	started_at: string;
	elapsed_s: number;
}

export interface EffortSummary<E extends EffortLike> {
	count: number;
	best: E | null;
	median: number | null;
	first: string | null;
	last: string | null;
}

export function summarizeEfforts<E extends EffortLike>(
	efforts: readonly E[],
): EffortSummary<E> {
	if (efforts.length === 0)
		return { count: 0, best: null, median: null, first: null, last: null };
	const times = efforts.map((e) => e.elapsed_s).sort((a, b) => a - b);
	const mid = Math.floor(times.length / 2);
	const median =
		times.length % 2 === 1 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
	let best = efforts[0];
	let first = efforts[0].started_at;
	let last = efforts[0].started_at;
	for (const effort of efforts) {
		// Ties go to the earlier effort: that one set the record.
		if (
			effort.elapsed_s < best.elapsed_s ||
			(effort.elapsed_s === best.elapsed_s && effort.started_at < best.started_at)
		)
			best = effort;
		if (effort.started_at < first) first = effort.started_at;
		if (effort.started_at > last) last = effort.started_at;
	}
	return { count: efforts.length, best, median, first, last };
}

/** Rank by time (1 = fastest; equal times share a rank) and gap to the PR. */
export function rankEfforts<E extends EffortLike>(
	efforts: readonly E[],
): (E & { rank: number; gap: number })[] {
	const times = efforts.map((e) => e.elapsed_s).sort((a, b) => a - b);
	const best = times[0] ?? 0;
	return efforts.map((effort) => ({
		...effort,
		// Competition ranking: 1 + how many were strictly faster.
		rank: times.findIndex((t) => t === effort.elapsed_s) + 1,
		gap: effort.elapsed_s - best,
	}));
}

/**
 * Centred moving average over `window` neighbours (fewer at the ends), so one
 * odd effort does not swing the line.
 */
export function rollingMean(values: readonly number[], window: number): number[] {
	const half = Math.floor(window / 2);
	return values.map((_, i) => {
		const slice = values.slice(Math.max(0, i - half), i + half + 1);
		return slice.reduce((s, v) => s + v, 0) / slice.length;
	});
}

/**
 * Fitness on a segment: metres covered per heartbeat, the segment's length over
 * the beats the effort took (average HR times minutes). It is speed divided by
 * heart rate (runners' "efficiency factor") in a unit you can picture, so it
 * rises when the same run costs less, whether that day was easy or hard.
 * Higher is fitter. Uses the segment length rather than each effort's GPS
 * distance, so GPS noise does not leak in. Null without average HR.
 */
export function metresPerBeat(
	effort: { avg_hr: number | null; elapsed_s: number },
	lengthM: number,
): number | null {
	const beats = heartbeats(effort);
	return beats == null || beats <= 0 ? null : lengthM / beats;
}

/** Heartbeats spent on an effort: average HR times minutes. */
export function heartbeats(effort: { avg_hr: number | null; elapsed_s: number }): number | null {
	return effort.avg_hr == null ? null : (effort.avg_hr * effort.elapsed_s) / 60;
}

/** "+0:17" style gap to the PR; "PR" for the record itself. */
export function fmtGap(seconds: number): string {
	if (seconds <= 0) return "PR";
	const s = Math.round(seconds);
	const h = Math.floor(s / 3600);
	const m = Math.floor((s % 3600) / 60);
	const sec = String(s % 60).padStart(2, "0");
	return h > 0 ? `+${h}:${String(m).padStart(2, "0")}:${sec}` : `+${m}:${sec}`;
}
