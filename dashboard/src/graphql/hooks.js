import { useMutation, useQuery } from "@tanstack/react-query";
import { toActivitySetInput } from "@/lib/annotations";
import { graphQLClient } from "./client";
import { ActivitiesSmokeDocument, ActivityDetailDocument, CalendarActivitiesDocument, DeleteExerciseDocument, ExercisesDocument, FoodOptionsDocument, InsertExerciseDocument, SportsDocument, DayPlansDocument, WeekNotesDocument, WeekObjectivesDocument, RacesDocument, InsertRaceDocument, UpdateRaceDocument, DeleteRaceDocument, InsertDayPlanDocument, UpdateDayPlanDocument, DeleteDayPlanDocument, JournalKindsDocument, JournalEntriesDocument, InsertJournalEntryDocument, UpdateJournalEntryDocument, DeleteJournalEntryDocument, UpsertWeekNoteDocument, DeleteWeekNoteDocument, InsertWeekObjectiveDocument, UpdateWeekObjectiveDocument, DeleteWeekObjectiveDocument, UpdateActivityDocument, UpdateExerciseDocument, } from "./generated";
export function useActivitiesSmokeQuery() {
    return useQuery({
        queryKey: ["ActivitiesSmoke"],
        queryFn: () => graphQLClient.request(ActivitiesSmokeDocument),
    });
}
export function useCalendarActivitiesQuery() {
    return useQuery({
        queryKey: ["activities"],
        queryFn: () => graphQLClient.request(CalendarActivitiesDocument),
    });
}
export function useActivityDetailQuery(id) {
    return useQuery({
        queryKey: ["activity", id],
        enabled: Boolean(id),
        queryFn: () => graphQLClient.request(ActivityDetailDocument, {
            id,
        }),
        select: (data) => data.activities_by_pk,
    });
}
export function useUpdateActivityMutation() {
    return useMutation({
        mutationFn: ({ id, patch }) => graphQLClient.request(UpdateActivityDocument, {
            id,
            set: toActivitySetInput(patch),
        }),
    });
}
export function useFoodOptionsQuery() {
    return useQuery({
        queryKey: ["food-options"],
        queryFn: () => graphQLClient.request(FoodOptionsDocument),
    });
}
export function useExercisesQuery() {
    return useQuery({
        queryKey: ["exercises"],
        queryFn: () => graphQLClient.request(ExercisesDocument),
    });
}
export function useInsertExerciseMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(InsertExerciseDocument, variables),
    });
}
export function useUpdateExerciseMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpdateExerciseDocument, variables),
    });
}
export function useDeleteExerciseMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteExerciseDocument, variables),
    });
}
export function useSportsQuery() {
    return useQuery({
        queryKey: ["sports"],
        queryFn: () => graphQLClient.request(SportsDocument),
        select: (data) => data.sports,
    });
}
export function useRacesQuery() {
    return useQuery({
        queryKey: ["races"],
        queryFn: () => graphQLClient.request(RacesDocument),
        select: (data) => data.races,
    });
}
export function useInsertRaceMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(InsertRaceDocument, variables),
    });
}
export function useUpdateRaceMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpdateRaceDocument, variables),
    });
}
export function useDeleteRaceMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteRaceDocument, variables),
    });
}
export function useDayPlansQuery() {
    return useQuery({
        queryKey: ["day-plans"],
        queryFn: () => graphQLClient.request(DayPlansDocument),
        select: (data) => data.day_plans,
    });
}
export function useInsertDayPlanMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(InsertDayPlanDocument, variables),
    });
}
export function useUpdateDayPlanMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpdateDayPlanDocument, variables),
    });
}
export function useDeleteDayPlanMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteDayPlanDocument, variables),
    });
}
export function useWeekNotesQuery() {
    return useQuery({
        queryKey: ["week-notes"],
        queryFn: () => graphQLClient.request(WeekNotesDocument),
        select: (data) => data.week_notes,
    });
}
export function useUpsertWeekNoteMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpsertWeekNoteDocument, variables),
    });
}
export function useDeleteWeekNoteMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteWeekNoteDocument, variables),
    });
}
// The kind vocabulary only changes when a migration adds a row, so it is held
// indefinitely rather than refetched on every calendar mount.
export function useJournalKindsQuery() {
    return useQuery({
        queryKey: ["journal-kinds"],
        staleTime: Infinity,
        queryFn: () => graphQLClient.request(JournalKindsDocument),
        select: (data) => data.journal_kinds,
    });
}
export function useJournalEntriesQuery() {
    return useQuery({
        queryKey: ["journal-entries"],
        queryFn: () => graphQLClient.request(JournalEntriesDocument),
        select: (data) => data.journal_entries,
    });
}
export function useInsertJournalEntryMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(InsertJournalEntryDocument, variables),
    });
}
export function useUpdateJournalEntryMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpdateJournalEntryDocument, variables),
    });
}
export function useDeleteJournalEntryMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteJournalEntryDocument, variables),
    });
}
export function useWeekObjectivesQuery() {
    return useQuery({
        queryKey: ["week-objectives"],
        queryFn: () => graphQLClient.request(WeekObjectivesDocument),
        select: (data) => data.week_objectives,
    });
}
export function useInsertWeekObjectiveMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(InsertWeekObjectiveDocument, variables),
    });
}
export function useUpdateWeekObjectiveMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UpdateWeekObjectiveDocument, variables),
    });
}
export function useDeleteWeekObjectiveMutation() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(DeleteWeekObjectiveDocument, variables),
    });
}
