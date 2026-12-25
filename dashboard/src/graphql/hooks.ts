import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toActivitySetInput, type AnnotationInput } from "@/lib/annotations";
import { ClientError } from "graphql-request";
import { graphQLClient } from "./client";
import {
	ActivitiesSmokeDocument,
	PlannerDocument,
	CreateSeasonDocument,
	RemoveSeasonDocument,
	type GeneratedRemoveSeasonMutationVariables,
	SaveTrainingBlockDocument,
	RemoveTrainingBlockDocument,
	type GeneratedCreateSeasonMutationVariables,
	type GeneratedSaveTrainingBlockMutationVariables,
	type GeneratedRemoveTrainingBlockMutationVariables,
	ActivityDetailDocument,
	type GeneratedActivityDetailQueryVariables,
	CalendarActivitiesDocument,
	DeleteExerciseDocument,
	type GeneratedDeleteExerciseMutationVariables,
	ExercisesDocument,
	FoodOptionsDocument,
	InsertExerciseDocument,
	type GeneratedInsertExerciseMutationVariables,
	SportsDocument,
	DayPlansDocument,
	type GeneratedDayPlansQuery,
	WeekNotesDocument,
	WeekObjectivesDocument,
	RacesDocument,
	InsertRaceDocument,
	type GeneratedInsertRaceMutationVariables,
	UpdateRaceDocument,
	type GeneratedUpdateRaceMutationVariables,
	DeleteRaceDocument,
	type GeneratedDeleteRaceMutationVariables,
	InsertDayPlanDocument,
	type GeneratedInsertDayPlanMutationVariables,
	UpdateDayPlanDocument,
	type GeneratedUpdateDayPlanMutationVariables,
	DeleteDayPlanDocument,
	type GeneratedDeleteDayPlanMutationVariables,
	JournalKindsDocument,
	JournalEntriesDocument,
	InsertJournalEntryDocument,
	type GeneratedInsertJournalEntryMutationVariables,
	UpdateJournalEntryDocument,
	type GeneratedUpdateJournalEntryMutationVariables,
	DeleteJournalEntryDocument,
	type GeneratedDeleteJournalEntryMutationVariables,
	UpsertWeekNoteDocument,
	type GeneratedUpsertWeekNoteMutationVariables,
	DeleteWeekNoteDocument,
	type GeneratedDeleteWeekNoteMutationVariables,
	InsertWeekObjectiveDocument,
	type GeneratedInsertWeekObjectiveMutationVariables,
	UpdateWeekObjectiveDocument,
	type GeneratedUpdateWeekObjectiveMutationVariables,
	DeleteWeekObjectiveDocument,
	type GeneratedDeleteWeekObjectiveMutationVariables,
	UpdateActivityDocument,
	UpdateExerciseDocument,
	type GeneratedUpdateExerciseMutationVariables,
} from "./generated";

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

export function useActivityDetailQuery(id: string | undefined) {
	return useQuery({
		queryKey: ["activity", id],
		enabled: Boolean(id),
		queryFn: () =>
			graphQLClient.request(ActivityDetailDocument, {
				id,
			} as GeneratedActivityDetailQueryVariables),
		select: (data) => data.activities_by_pk,
	});
}

export interface UpdateActivityVariables {
	id: string;
	patch: AnnotationInput;
}

export function useUpdateActivityMutation() {
	return useMutation({
		mutationFn: ({ id, patch }: UpdateActivityVariables) =>
			graphQLClient.request(UpdateActivityDocument, {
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
		mutationFn: (variables: GeneratedInsertExerciseMutationVariables) =>
			graphQLClient.request(InsertExerciseDocument, variables),
	});
}

export function useUpdateExerciseMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedUpdateExerciseMutationVariables) =>
			graphQLClient.request(UpdateExerciseDocument, variables),
	});
}

export function useDeleteExerciseMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteExerciseMutationVariables) =>
			graphQLClient.request(DeleteExerciseDocument, variables),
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
		mutationFn: (variables: GeneratedInsertRaceMutationVariables) =>
			graphQLClient.request(InsertRaceDocument, variables),
	});
}

export function useUpdateRaceMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedUpdateRaceMutationVariables) =>
			graphQLClient.request(UpdateRaceDocument, variables),
	});
}

export function useDeleteRaceMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteRaceMutationVariables) =>
			graphQLClient.request(DeleteRaceDocument, variables),
	});
}

// Keep existing plans visible while migrations 27 and 28 roll out.
export async function fetchDayPlans(): Promise<GeneratedDayPlansQuery> {
	try {
		return await graphQLClient.request(DayPlansDocument);
	} catch (error) {
		if (!(error instanceof ClientError)) throw error;
		const errors = error.response.errors;
		if (
			!errors?.length ||
			!errors.every((e) =>
				/field '(source|effort|duration_min|distance_m|elevation_gain_m)' not found in type: 'day_plans'/.test(
					e.message,
				),
			)
		)
			throw error;
		const noSource = errors.some((e) => e.message.includes("field 'source'"));
		type LegacyPlan = Pick<
			GeneratedDayPlansQuery["day_plans"][number],
			"id" | "date" | "sport" | "note"
		> & { source?: string };
		const { day_plans } = await graphQLClient.request<{
			day_plans: LegacyPlan[];
		}>(
			noSource
				? `query LegacyDayPlans { day_plans(order_by:{date:asc}) { id date sport note } }`
				: `query TextDayPlans { day_plans(order_by:{date:asc}) { id date sport note source } }`,
		);
		return {
			day_plans: day_plans.map((plan) => ({
				...plan,
				source: plan.source ?? "athlete",
				effort: null,
				duration_min: null,
				distance_m: null,
				elevation_gain_m: null,
			})),
		};
	}
}

export function useDayPlansQuery() {
	return useQuery({
		queryKey: ["day-plans"],
		queryFn: fetchDayPlans,
		select: (data) => data.day_plans,
	});
}

export function useInsertDayPlanMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedInsertDayPlanMutationVariables) =>
			graphQLClient.request(InsertDayPlanDocument, variables),
	});
}

export function useUpdateDayPlanMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedUpdateDayPlanMutationVariables) =>
			graphQLClient.request(UpdateDayPlanDocument, variables),
	});
}

export function useDeleteDayPlanMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteDayPlanMutationVariables) =>
			graphQLClient.request(DeleteDayPlanDocument, variables),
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
		mutationFn: (variables: GeneratedUpsertWeekNoteMutationVariables) =>
			graphQLClient.request(UpsertWeekNoteDocument, variables),
	});
}

export function useDeleteWeekNoteMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteWeekNoteMutationVariables) =>
			graphQLClient.request(DeleteWeekNoteDocument, variables),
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
		mutationFn: (variables: GeneratedInsertJournalEntryMutationVariables) =>
			graphQLClient.request(InsertJournalEntryDocument, variables),
	});
}

export function useUpdateJournalEntryMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedUpdateJournalEntryMutationVariables) =>
			graphQLClient.request(UpdateJournalEntryDocument, variables),
	});
}

export function useDeleteJournalEntryMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteJournalEntryMutationVariables) =>
			graphQLClient.request(DeleteJournalEntryDocument, variables),
	});
}

export function useWeekObjectivesQuery(enabled = true) {
	return useQuery({
		enabled,
		queryKey: ["week-objectives"],
		queryFn: () => graphQLClient.request(WeekObjectivesDocument),
		select: (data) => data.week_objectives,
	});
}

export function useInsertWeekObjectiveMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedInsertWeekObjectiveMutationVariables) =>
			graphQLClient.request(InsertWeekObjectiveDocument, variables),
	});
}

export function useUpdateWeekObjectiveMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedUpdateWeekObjectiveMutationVariables) =>
			graphQLClient.request(UpdateWeekObjectiveDocument, variables),
	});
}

export function useDeleteWeekObjectiveMutation() {
	return useMutation({
		mutationFn: (variables: GeneratedDeleteWeekObjectiveMutationVariables) =>
			graphQLClient.request(DeleteWeekObjectiveDocument, variables),
	});
}

export function usePlannerQuery() {
	return useQuery({
		queryKey: ["planner"],
		queryFn: () => graphQLClient.request(PlannerDocument),
	});
}
function usePlannerMutation<T>(mutationFn: (variables: T) => Promise<unknown>) {
	const client = useQueryClient();
	return useMutation({
		mutationFn,
		onSuccess: () => client.invalidateQueries({ queryKey: ["planner"] }),
	});
}
export function useRemoveSeasonMutation() {
	return usePlannerMutation(
		async (variables: GeneratedRemoveSeasonMutationVariables) => {
			const result = await graphQLClient.request(
				RemoveSeasonDocument,
				variables,
			);
			if (!result.delete_seasons_by_pk) throw new Error("Season not found");
		},
	);
}
export function useCreateSeasonMutation() {
	return usePlannerMutation(
		(variables: GeneratedCreateSeasonMutationVariables) =>
			graphQLClient.request(CreateSeasonDocument, variables),
	);
}
export function useSaveBlockMutation() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: (variables: GeneratedSaveTrainingBlockMutationVariables) =>
			graphQLClient.request(SaveTrainingBlockDocument, variables),
		onSuccess: () =>
			Promise.all([
				client.invalidateQueries({ queryKey: ["planner"] }),
				client.invalidateQueries({ queryKey: ["week-objectives"] }),
			]),
	});
}
export function useRemoveBlockMutation() {
	return usePlannerMutation(
		(variables: GeneratedRemoveTrainingBlockMutationVariables) =>
			graphQLClient.request(RemoveTrainingBlockDocument, variables),
	);
}
