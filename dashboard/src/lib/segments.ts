import { ClientError } from "graphql-request";
import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseQueryResult,
} from "@tanstack/react-query";

import { graphQLClient } from "@/graphql/client";
import type { Category } from "@/lib/activity-types";
import type { ActivitySample } from "@/lib/queries";

// Segments exist for these sports only; save_segment rejects the rest.
export const SEGMENT_SPORTS: readonly Category[] = ["running", "skiing"];

// segments_min_length in the database. The client checks it against the
// selection's distance, which can differ from the line's length by a little;
// the database has the final say.
export const MIN_SEGMENT_KM = 0.2;

export function canHaveSegments(category: Category): boolean {
	return SEGMENT_SPORTS.includes(category);
}

// Raw request, hand-typed, so the generated types stay untouched (as in
// lib/shoes.ts).
const SAVE_SEGMENT = /* GraphQL */ `
	mutation SaveSegment(
		$activityId: bigint!
		$fromS: Int!
		$toS: Int!
		$name: String!
	) {
		save_segment(
			args: {
				activity_id: $activityId
				from_elapsed_s: $fromS
				to_elapsed_s: $toS
				name: $name
			}
		) {
			id
			name
		}
	}
`;
// Do not ask for efforts here: Hasura builds a mutation's response in the same
// statement as the function call, which reads the data as it was before the
// function inserted them, so they always come back empty.

export interface SaveSegmentVariables {
	activityId: string;
	fromS: number;
	toS: number;
	name: string;
}

export interface SavedSegment {
	id: string | number;
	name: string;
}

export function useSaveSegment() {
	const queryClient = useQueryClient();
	return useMutation({
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["segments"] }),
		mutationFn: async (variables: SaveSegmentVariables) => {
			const data = await graphQLClient.request<{
				save_segment: SavedSegment[];
			}>(SAVE_SEGMENT, variables);
			const segment = data.save_segment[0];
			if (!segment) throw new Error("The segment was not saved");
			return segment;
		},
	});
}

// Every segment with the totals the list shows. geom arrives as GeoJSON, which
// Hasura returns natively for geometry columns: [lng, lat] pairs.
const SEGMENTS = /* GraphQL */ `
	query Segments {
		segments(order_by: { created_at: desc }) {
			id
			name
			sport
			geom
			length_m
			elevation_gain_m
			elevation_delta_m
			source_activity_id
			created_at
			efforts_aggregate {
				aggregate {
					count
					min {
						elapsed_s
					}
				}
			}
		}
	}
`;

export interface Segment {
	id: string | number;
	name: string;
	sport: string;
	geom: { coordinates: [number, number][] } | null;
	length_m: number | string;
	elevation_gain_m: number | string | null;
	elevation_delta_m: number | string | null;
	// The activity it was saved from; null once that activity is deleted.
	source_activity_id: string | number | null;
	created_at: string;
	efforts_aggregate: {
		aggregate: {
			count: number;
			min: { elapsed_s: number | null } | null;
		} | null;
	};
}

export function useSegments(): UseQueryResult<{ segments: Segment[] }, Error> {
	return useQuery({
		queryKey: ["segments"],
		queryFn: () => graphQLClient.request<{ segments: Segment[] }>(SEGMENTS),
	});
}

// Efforts go with it (ON DELETE CASCADE).
const DELETE_SEGMENT = /* GraphQL */ `
	mutation DeleteSegment($id: bigint!) {
		delete_segments_by_pk(id: $id) {
			id
		}
	}
`;

export function useDeleteSegment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: string) =>
			graphQLClient.request<{ delete_segments_by_pk: { id: string } | null }>(
				DELETE_SEGMENT,
				{ id },
			),
		// Drop it from the list at once rather than waiting on the refetch, so the
		// page never shows a segment that no longer exists.
		onSuccess: (_data, id) => {
			queryClient.setQueryData<{ segments: Segment[] }>(["segments"], (old) =>
				old
					? { segments: old.segments.filter((s) => String(s.id) !== id) }
					: old,
			);
			queryClient.removeQueries({ queryKey: ["segments", id] });
			return queryClient.invalidateQueries({
				queryKey: ["segments"],
			});
		},
	});
}

// One segment's efforts, newest first, with the activity each came from.
const SEGMENT_EFFORTS = /* GraphQL */ `
	query SegmentEfforts($segmentId: bigint!) {
		segment_efforts(
			where: { segment_id: { _eq: $segmentId } }
			order_by: { started_at: desc }
		) {
			id
			started_at
			ended_at
			elapsed_s
			distance_m
			avg_hr
			max_hr
			ascent_m
			activity {
				id
				name
				activity_type
				subtype
			}
		}
	}
`;

export interface SegmentEffort {
	id: string | number;
	started_at: string;
	ended_at: string;
	elapsed_s: number;
	distance_m: number | string;
	avg_hr: number | null;
	max_hr: number | null;
	ascent_m: number | null;
	activity: {
		id: string | number;
		name: string | null;
		activity_type: string | null;
		subtype: string | null;
	};
}

export function useSegmentEfforts(
	segmentId: string | null,
): UseQueryResult<{ segment_efforts: SegmentEffort[] }, Error> {
	return useQuery({
		queryKey: ["segments", segmentId, "efforts"],
		queryFn: () =>
			graphQLClient.request<{ segment_efforts: SegmentEffort[] }>(
				SEGMENT_EFFORTS,
				{ segmentId },
			),
		enabled: segmentId != null,
	});
}

// The samples of one effort: its activity's samples between the effort's start
// and end. Segments store only a 2D line, so this is where their elevation
// profile comes from.
const EFFORT_SAMPLES = /* GraphQL */ `
	query EffortSamples($activityId: bigint!, $from: timestamptz!, $to: timestamptz!) {
		activity_samples(
			where: {
				activity_id: { _eq: $activityId }
				recorded_at: { _gte: $from, _lte: $to }
			}
			order_by: { recorded_at: asc }
		) {
			elapsed_s
			distance_m
			altitude_m
			hr
			geom
		}
	}
`;

export function useEffortSamples(
	effort: SegmentEffort | null,
): UseQueryResult<{ activity_samples: ActivitySample[] }, Error> {
	return useQuery({
		queryKey: ["effort-samples", effort?.id],
		enabled: effort != null,
		queryFn: () =>
			graphQLClient.request<{ activity_samples: ActivitySample[] }>(EFFORT_SAMPLES, {
				activityId: effort?.activity.id,
				from: effort?.started_at,
				to: effort?.ended_at,
			}),
	});
}

// Effort times as a race clock: 4:05, 26:03, 1:02:09.
export function fmtEffortTime(seconds: number): string {
	const s = Math.round(seconds);
	const h = Math.floor(s / 3600);
	const m = Math.floor((s % 3600) / 60);
	const sec = String(s % 60).padStart(2, "0");
	return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

// The database's own message where it wrote one for people (too short, wrong
// sport, no GPS), a generic one otherwise.
export function saveSegmentError(error: unknown): string {
	const message =
		error instanceof ClientError
			? (error.response.errors?.[0]?.message ?? "")
			: error instanceof Error
				? error.message
				: "";
	if (
		/minimum is 200 m|only be saved from|has no GPS track/.test(message)
	) {
		return message.charAt(0).toUpperCase() + message.slice(1);
	}
	return "Could not save the segment";
}

// Fetch each matched line once, even when a run crosses it several times.
const ACTIVITY_SEGMENTS = /* GraphQL */ `
	query ActivitySegments($activityId: bigint!) {
		segments(where: { efforts: { activity_id: { _eq: $activityId } } }) {
			id
			name
			geom
			matches: efforts(where: { activity_id: { _eq: $activityId } }) {
				id
				started_at
				elapsed_s
			}
			efforts { elapsed_s }
		}
	}
`;

type ActivitySegment = Pick<Segment, "id" | "name" | "geom"> & {
	matches: Pick<SegmentEffort, "id" | "started_at" | "elapsed_s">[];
	efforts: { elapsed_s: number }[];
};

export function useActivitySegments(activityId: string) {
	return useQuery({
		queryKey: ["segments", "activity", activityId],
		queryFn: async () => {
			const { segments } = await graphQLClient.request<{ segments: ActivitySegment[] }>(
				ACTIVITY_SEGMENTS, { activityId },
			);
			return segments.flatMap(({ id, name, geom, matches, efforts }) => {
				const track = geom?.coordinates.map(([lng, lat]) => ({ lat, lng }));
				return matches.map((match) => ({
					...match,
					segmentId: id,
					name,
					track,
					// As on the segment page, ties share a rank.
					rank: 1 + efforts.filter((e) => e.elapsed_s < match.elapsed_s).length,
					total: efforts.length,
				}));
			}).sort((a, b) => a.started_at.localeCompare(b.started_at));
		},
	});
}
