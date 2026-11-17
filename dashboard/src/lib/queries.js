import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { graphQLClient } from "@/graphql/client";
import { useActivityDetailQuery, useCalendarActivitiesQuery, useRacesQuery, } from "@/graphql/hooks";
import { dayKey } from "@/lib/format";
export function useActivities() {
    return useCalendarActivitiesQuery();
}
export const num = (v) => v == null ? 0 : Number(v);
// Races indexed by their local YYYY-MM-DD date, so an activity can be matched
// to the race held on its day (activity.start_time -> dayKey).
export function useRacesByDay() {
    const { data } = useRacesQuery();
    return useMemo(() => {
        const map = new Map();
        for (const r of data ?? []) {
            const key = String(r.date);
            const list = map.get(key) ?? [];
            list.push({ id: r.id, name: r.name });
            map.set(key, list);
        }
        return map;
    }, [data]);
}
// The race held on an activity's day, if any (first when multiple exist).
export function raceForStartTime(racesByDay, startTime) {
    if (!startTime)
        return null;
    return racesByDay.get(dayKey(new Date(startTime)))?.[0] ?? null;
}
const SLEEP_NIGHTS = /* GraphQL */ `
	query SleepNights($limit: Int = 14) {
		sleep(order_by: { calendar_date: desc }, limit: $limit) {
			calendar_date
			total_sleep_s
			deep_sleep_s
			light_sleep_s
			rem_sleep_s
			awake_s
			sleep_score
			resting_hr
			avg_hrv
		}
	}
`;
export function useSleep(limit = 14) {
    return useQuery({
        queryKey: ["sleep", limit],
        queryFn: () => graphQLClient.request(SLEEP_NIGHTS, { limit }),
    });
}
const HRV_DAYS = /* GraphQL */ `
	query HrvDays($limit: Int = 30) {
		daily_hrv(order_by: { calendar_date: desc }, limit: $limit) {
			calendar_date
			weekly_avg
			last_night_avg
			last_night_5min_high
			baseline_balanced_low
			baseline_balanced_upper
			status
			feedback_phrase
		}
	}
`;
export function useHrv(limit = 30) {
    return useQuery({
        queryKey: ["hrv", limit],
        queryFn: () => graphQLClient.request(HRV_DAYS, { limit }),
    });
}
// The morning (AFTER_WAKEUP_RESET) snapshot is the headline readiness value.
const READINESS_DAYS = /* GraphQL */ `
	query ReadinessDays($limit: Int = 30) {
		training_readiness(
			where: { input_context: { _eq: "AFTER_WAKEUP_RESET" } }
			order_by: { calendar_date: desc, timestamp: desc }
			limit: $limit
		) {
			calendar_date
			timestamp
			score
			level
			recovery_time
			recovery_time_change_phrase
			feedback_short
			acute_load
			acwr_factor_percent
			acwr_factor_feedback
			stress_history_factor_percent
			stress_history_factor_feedback
			hrv_factor_percent
			hrv_factor_feedback
			sleep_score_factor_percent
			sleep_score_factor_feedback
			recovery_time_factor_percent
			recovery_time_factor_feedback
			sleep_history_factor_percent
			sleep_history_factor_feedback
		}
	}
`;
export function useReadiness(limit = 30) {
    return useQuery({
        queryKey: ["readiness", limit],
        queryFn: () => graphQLClient.request(READINESS_DAYS, { limit }),
    });
}
export function useActivity(id) {
    return useActivityDetailQuery(id);
}
const ACTIVITY_SAMPLES = `
	query ActivitySamples($id: bigint!) {
		activity_samples(
			where: { activity_id: { _eq: $id } }
			order_by: { elapsed_s: asc }
		) {
			elapsed_s
			distance_m
			altitude_m
			hr
			geom
		}
	}
`;
export function useActivitySamples(id) {
    return useQuery({
        queryKey: ["activity-samples", id],
        enabled: id != null,
        queryFn: () => graphQLClient.request(ACTIVITY_SAMPLES, { id }),
    });
}
