import { useQuery } from "@tanstack/react-query";
import { graphQLClient } from "@/graphql/client";
const GAP_CURVE = `
	query GapCurve {
		gap_curve(order_by: { grade_pct: asc }) {
			grade_pct
			factor
			windows
			activities
		}
	}
`;
export function useGapCurve() {
    return useQuery({
        queryKey: ["gap-curve"],
        queryFn: () => graphQLClient.request(GAP_CURVE),
    });
}
// Strava's equal-heart-rate GAP (2017 model), as measured by Aaron Schroeder by
// uploading constant-grade synthetic runs: specialsauce/sources/strava.py.
// Keyed by grade in percent; linear in between.
const STRAVA_FACTORS = [
    [-45, 2.096],
    [-30, 1.495],
    [-25, 1.273],
    [-20, 1.081],
    [-15, 0.941],
    [-10, 0.876],
    [-8, 0.876],
    [-6, 0.891],
    [-4, 0.918],
    [-2, 0.96],
    [0, 1],
    [2, 1.055],
    [4, 1.135],
    [6, 1.228],
    [8, 1.337],
    [10, 1.459],
    [15, 1.846],
    [20, 2.297],
    [25, 2.727],
    [30, 3.158],
    [45, 4.286],
];
export function stravaFactor(gradePct) {
    const g = Math.min(45, Math.max(-45, gradePct));
    for (let i = 1; i < STRAVA_FACTORS.length; i++) {
        const [g1, f1] = STRAVA_FACTORS[i];
        if (g <= g1) {
            const [g0, f0] = STRAVA_FACTORS[i - 1];
            return f0 + ((f1 - f0) * (g - g0)) / (g1 - g0);
        }
    }
    return STRAVA_FACTORS[STRAVA_FACTORS.length - 1][1];
}
// Grade adjusted distance over distance for a run, or null where it has no
// samples (or isn't a run) and so no GAP.
export function gapRatio(activity) {
    const ratio = activity.gap?.gap_ratio;
    return ratio == null ? null : Number(ratio);
}
