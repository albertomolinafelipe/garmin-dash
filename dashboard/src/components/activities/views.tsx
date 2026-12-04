import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import {
	categoryColor,
	categoryIcon,
	categoryOf,
	needsAnnotation,
} from "@/lib/activity-types";
import { fmtDay, fmtDistance, fmtDuration } from "@/lib/format";
import {
	num,
	raceForStartTime,
	type RaceRef,
	useActivity,
	useActivitySamples,
	type CalendarActivity,
} from "@/lib/queries";
import { buildSamplePoints } from "@/lib/samples";
import { raceIcon as RaceIcon } from "@/lib/plans";

const RoutePreviewMap = lazy(() =>
	import("@/components/calendar/route-preview-map").then((m) => ({
		default: m.RoutePreviewMap,
	})),
);

// Cards come in batches ("Show more" adds one), since each thumbnail is a real
// Leaflet map. Three full rows of four.
export const BATCH_SIZE = 12;

interface ViewProps {
	activities: CalendarActivity[];
	racesByDay: Map<string, RaceRef[]>;
}

function useOpenActivity() {
	const navigate = useNavigate();
	return (id: unknown) => navigate(`/activities/${String(id)}`);
}

function vert(activity: CalendarActivity) {
	const value = num(activity.elevation_gain_m);
	return value ? `${Math.round(value)} m` : "—";
}

function Flags({
	activity,
	racesByDay,
}: {
	activity: CalendarActivity;
	racesByDay: Map<string, RaceRef[]>;
}) {
	return (
		<>
			{raceForStartTime(racesByDay, activity.start_time) ? (
				<RaceIcon className="text-race size-4 shrink-0" aria-label="Race" />
			) : null}
			{needsAnnotation(activity) ? (
				<Badge variant="outline" className="shrink-0 text-[10px]">
					Needs annotation
				</Badge>
			) : null}
		</>
	);
}

export function ActivityCards({ activities, racesByDay }: ViewProps) {
	const open = useOpenActivity();
	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{activities.map((activity) => {
					const category = categoryOf(activity.activity_type, activity.subtype);
					const Icon = categoryIcon[category];
					return (
						<button
							key={String(activity.id)}
							type="button"
							onClick={() => open(activity.id)}
							className="bg-card hover:border-primary/40 flex flex-col overflow-hidden rounded-xl border text-left transition-colors"
						>
							{activity.start_lat == null ? (
								<div
									className="h-32"
									style={{ backgroundColor: `${categoryColor[category]}18` }}
								/>
							) : (
								<Suspense fallback={<div className="bg-muted h-32" />}>
									<CardMap id={String(activity.id)} />
								</Suspense>
							)}
							<div className="flex flex-col gap-1 p-3">
								<div className="flex min-w-0 items-center gap-2">
									<Icon
										size={16}
										className="shrink-0"
										style={{ color: categoryColor[category] }}
									/>
									<span className="truncate text-sm font-medium">
										{activity.name ?? "—"}
									</span>
									<Flags activity={activity} racesByDay={racesByDay} />
								</div>
								<span className="text-muted-foreground truncate text-xs">
									{fmtDay(activity.start_time)}
								</span>
								<div className="text-muted-foreground mt-1 flex gap-3 text-xs tabular-nums">
									<span>{fmtDistance(num(activity.distance_m))}</span>
									<span>{fmtDuration(num(activity.duration_s))}</span>
									<span>{vert(activity)}</span>
								</div>
							</div>
						</button>
					);
				})}
		</div>
	);
}

// Split out so a card's track queries only run when it mounts. Older activities
// carry a stream payload; newer ones only have full-resolution samples, so fall
// back to those rather than showing an empty thumbnail.
function CardMap({ id }: { id: string }) {
	const { data } = useActivity(id);
	const streamTrack = data?.activity_streams[0]?.payload?.track ?? [];
	const { data: samplesData } = useActivitySamples(
		data && streamTrack.length < 2 ? id : undefined,
	);
	const track =
		streamTrack.length > 1
			? streamTrack
			: buildSamplePoints(samplesData?.activity_samples ?? []).track;
	if (track.length < 2) return <div className="bg-muted h-32" />;
	return <RoutePreviewMap track={track} className="h-32" />;
}
