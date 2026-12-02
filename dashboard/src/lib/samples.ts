import { sampleGrades } from "@/lib/grade";
import type { ActivitySample } from "@/lib/queries";

export interface SamplePoint {
	d: number; // cumulative distance, km
	t: number; // elapsed time, seconds
	hr: number | null;
	elevation: number | null;
	grade: number | null; // signed, percent
	ascent: number; // metres climbed so far
	descent: number; // metres descended so far
	lat?: number;
	lng?: number;
}

// Altitude has to move this far from the last counted level before it counts,
// so barometer jitter is not summed into the total. 1.5 m lands the final
// ascent within a few percent of Garmin's elevation gain on our runs and hikes.
const CLIMB_THRESHOLD_M = 1.5;

// Running ascent and descent at every sample, with hysteresis: a change is
// counted only once it exceeds the threshold, measured from the last level
// where something was counted.
export function cumulativeClimb(
	altitude: (number | null)[],
	thresholdM = CLIMB_THRESHOLD_M,
): { ascent: number[]; descent: number[] } {
	const ascent: number[] = [];
	const descent: number[] = [];
	let up = 0;
	let down = 0;
	let ref: number | null = null;
	for (const z of altitude) {
		if (z != null) {
			if (ref == null) ref = z;
			else if (z - ref >= thresholdM) {
				up += z - ref;
				ref = z;
			} else if (ref - z >= thresholdM) {
				down += ref - z;
				ref = z;
			}
		}
		ascent.push(up);
		descent.push(down);
	}
	return { ascent, descent };
}

// Collapse the full-resolution samples down to a chart-sized series, keyed by
// distance. Thinning keeps recharts responsive on multi-thousand-point runs; the
// map polyline reads the same thinned points so a hovered index lines up on both.
// Grade and climb are computed before thinning, so they see every altitude fix.
export function buildSamplePoints(samples: ActivitySample[]): {
	points: SamplePoint[];
	track: { lat: number; lng: number }[];
	hasHr: boolean;
	hasElevation: boolean;
} {
	const MAX_POINTS = 700;
	const step = Math.max(1, Math.ceil(samples.length / MAX_POINTS));
	const grades = sampleGrades(
		samples.map((s) => (s.distance_m == null ? null : Number(s.distance_m))),
		samples.map((s) => (s.altitude_m == null ? null : Number(s.altitude_m))),
	);
	const climb = cumulativeClimb(
		samples.map((s) => (s.altitude_m == null ? null : Number(s.altitude_m))),
	);
	const points: SamplePoint[] = [];
	let hasHr = false;
	let hasElevation = false;
	for (let i = 0; i < samples.length; i += step) {
		const s = samples[i];
		const coords = s.geom?.coordinates;
		const elevation = s.altitude_m == null ? null : Number(s.altitude_m);
		if (s.hr != null) hasHr = true;
		if (elevation != null) hasElevation = true;
		points.push({
			d: Number(s.distance_m ?? 0) / 1000,
			t: Number(s.elapsed_s ?? 0),
			hr: s.hr ?? null,
			elevation,
			grade: grades[i],
			ascent: climb.ascent[i],
			descent: climb.descent[i],
			lat: coords ? coords[1] : undefined,
			lng: coords ? coords[0] : undefined,
		});
	}
	const track = points.flatMap((p) =>
		p.lat != null && p.lng != null ? [{ lat: p.lat, lng: p.lng }] : [],
	);
	return { points, track, hasHr, hasElevation };
}

export interface RangeStats {
	distanceKm: number;
	seconds: number;
	ascent: number;
	descent: number;
	// Net elevation change, end minus start; null without altitude at both ends.
	elevationChange: number | null;
	// Time-weighted, so stretches with sparse samples count for their duration.
	avgHr: number | null;
	maxHr: number | null;
}

// Totals between two chart points, in either order. Ascent and descent come from
// the running sums, so they match the "Climbed" figures shown on hover.
export function rangeStats(
	points: SamplePoint[],
	a: number,
	b: number,
): RangeStats {
	const from = Math.max(0, Math.min(a, b));
	const to = Math.min(points.length - 1, Math.max(a, b));
	const start = points[from];
	const end = points[to];
	let hrTime = 0;
	let hrSum = 0;
	let maxHr: number | null = null;
	for (let i = from; i <= to; i++) {
		const hr = points[i].hr;
		if (hr == null) continue;
		if (maxHr == null || hr > maxHr) maxHr = hr;
		// Each sample stands for the time until the next one inside the range; a
		// single-point range still averages to that point's value.
		const dt = i < to ? points[i + 1].t - points[i].t : 0;
		hrTime += dt;
		hrSum += hr * dt;
	}
	let avgHr: number | null = null;
	if (hrTime > 0) avgHr = hrSum / hrTime;
	else if (maxHr != null) avgHr = maxHr;
	return {
		distanceKm: end.d - start.d,
		seconds: end.t - start.t,
		ascent: end.ascent - start.ascent,
		descent: end.descent - start.descent,
		elevationChange:
			start.elevation != null && end.elevation != null
				? end.elevation - start.elevation
				: null,
		avgHr,
		maxHr,
	};
}

// Distances (km) for the dotted kilometre markers: every km, coarsened to 2, 5,
// 10… on long activities so the chart does not turn into a barcode.
export function kmMarks(maxKm: number, maxLines = 40): number[] {
	const steps = [1, 2, 5, 10, 20, 50, 100];
	const step =
		steps.find((s) => Math.floor(maxKm / s) <= maxLines) ?? steps.at(-1)!;
	const marks: number[] = [];
	for (let km = step; km < maxKm; km += step) marks.push(km);
	return marks;
}
