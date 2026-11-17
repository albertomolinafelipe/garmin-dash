import { useMemo } from "react";
import { useDayPlansQuery, useJournalEntriesQuery, useJournalKindsQuery, useRacesQuery, useWeekNotesQuery, useWeekObjectivesQuery, } from "@/graphql/hooks";
import { dayKey } from "@/lib/format";
import { toIsoWeek } from "@/lib/plans";
import { useActivities } from "@/lib/queries";
import { computeWeekTotals, indexDayPlans, indexJournalEntries, indexObjectives, indexRaces, indexWeekNotes, } from "./model";
// Everything the calendar surfaces need, already indexed for per-cell lookup.
// Both the month calendar and the overview week strip read from here so a new
// calendar layer only has to be added once.
export function useCalendarData() {
    const { data, isLoading } = useActivities();
    const { data: dayPlans } = useDayPlansQuery();
    const { data: objectives } = useWeekObjectivesQuery();
    const { data: weekNotes } = useWeekNotesQuery();
    const { data: races } = useRacesQuery();
    const { data: journalEntries } = useJournalEntriesQuery();
    const { data: journalKinds } = useJournalKindsQuery();
    const activities = useMemo(() => data?.activities ?? [], [data]);
    const dayPlansByDay = useMemo(() => indexDayPlans((dayPlans ?? [])), [dayPlans]);
    const objectivesByWeek = useMemo(() => indexObjectives((objectives ?? [])), [objectives]);
    const noteByWeek = useMemo(() => indexWeekNotes((weekNotes ?? [])), [weekNotes]);
    const racesByDay = useMemo(() => indexRaces((races ?? [])), [races]);
    // Ranges are expanded to one bucket per covered day here, so day cells look
    // journal entries up exactly like plans and races.
    const journalByDay = useMemo(() => indexJournalEntries((journalEntries ?? [])), [journalEntries]);
    const totalsByWeekStart = useMemo(() => computeWeekTotals(activities), [activities]);
    const activitiesByWeek = useMemo(() => {
        const map = new Map();
        for (const a of activities) {
            if (!a.start_time)
                continue;
            const key = toIsoWeek(new Date(a.start_time));
            (map.get(key) ?? map.set(key, []).get(key))?.push(a);
        }
        return map;
    }, [activities]);
    return {
        activities,
        isLoading,
        dayPlansByDay,
        objectivesByWeek,
        noteByWeek,
        racesByDay,
        journalByDay,
        journalKinds: journalKinds,
        totalsByWeekStart,
        activitiesByWeek,
    };
}
// Activities for one day, optionally narrowed to a category filter.
export function indexActivitiesByDay(activities, keep = () => true) {
    const map = new Map();
    for (const a of activities) {
        if (!a.start_time || !keep(a))
            continue;
        const key = dayKey(new Date(a.start_time));
        (map.get(key) ?? map.set(key, []).get(key))?.push(a);
    }
    return map;
}
