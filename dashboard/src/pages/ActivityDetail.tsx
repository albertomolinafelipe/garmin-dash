import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
	Check,
	Clock3,
	Flame,
	Gauge,
	Heart,
	Mountain,
	Route,
} from "lucide-react";
import type { LatLngBoundsExpression, LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { Link, useParams } from "react-router-dom";
import {
	CircleMarker,
	MapContainer,
	Polyline,
	TileLayer,
	useMap,
} from "react-leaflet";

import "@/lib/leaflet-gesture";
import {
	Area,
	CartesianGrid,
	ComposedChart,
	Line,
	XAxis,
	YAxis,
} from "recharts";

import { DaySleepPanel } from "@/components/day-sleep-panel";
import { ActivitySummary } from "@/components/activity-summary";
import { GradeLegend } from "@/components/grade-legend";
import { ClimbingAnnotation } from "@/components/annotations/ClimbingAnnotation";
import { RunningAnnotation } from "@/components/annotations/RunningAnnotation";
import { ShoeField } from "@/components/annotations/shoe-field";
import { StrengthAnnotation } from "@/components/annotations/StrengthAnnotation";
import { MuscleMapCard } from "@/components/muscle-map";
import { useAnnotationSave } from "@/components/annotations/use-annotation-save";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TerrainRouteMap = lazy(() =>
	import("@/components/TerrainRouteMap").then((m) => ({
		default: m.TerrainRouteMap,
	})),
);
const TerrainMap = lazy(() =>
	import("@/components/TerrainMap").then((m) => ({ default: m.TerrainMap })),
);
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import { useFoodOptionsQuery } from "@/graphql/hooks";
import {
	categoryColor,
	categoryIcon,
	categoryOf,
	effectiveSubtype,
	iconifyIcon,
	needsAnnotation,
	shoeRequired,
} from "@/lib/activity-types";
import { dayKey, fmtDate, fmtDistance, fmtDuration } from "@/lib/format";
import {
	STADIA_ATTRIBUTION,
	STADIA_MAX_ZOOM,
	routeCasingColor,
	routeColor,
	STADIA_SATELLITE_TILE_URL,
} from "@/lib/map-tiles";
import { KEEP_IN_VIEW_MARGIN } from "@/lib/keep-in-view";
import { cn } from "@/lib/utils";
import {
	type ActivityDetail as Activity,
	type StreamSample,
	num,
	raceForStartTime,
	useActivity,
	useActivitySamples,
	useRacesByDay,
} from "@/lib/queries";
import {
	type RouteSegment,
	gradeRuns,
	profileStops,
	routeSegments,
} from "@/lib/grade";
import { gapRatio } from "@/lib/gap";
import { type SamplePoint, buildSamplePoints } from "@/lib/samples";
import { raceIcon as RaceIcon } from "@/lib/plans";

const HR = "#E46876";
const ExpandIcon = iconifyIcon("mdi:arrow-expand");
const CollapseIcon = iconifyIcon("mdi:arrow-collapse");
const ELEVATION = "#7AA89F";

function elapsed(seconds: number): string {
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor((seconds % 3600) / 60);
	return hours ? `${hours}:${String(minutes).padStart(2, "0")}` : `${minutes}m`;
}

// Satellite: Stadia imagery (Leaflet). Terrain: flat topo map with hillshade and
// contours (MapLibre). 3D: MapTiler outdoor style with 3D terrain.
type MapMode = "satellite" | "terrain" | "3d";

// Leaflet counterpart of keepInView: pans to the hover marker when it nears
// or leaves the map edge, and leaves the map alone while it is in view.
function KeepMarkerInView({ marker }: { marker: { lat: number; lng: number } }) {
	const map = useMap();
	useEffect(() => {
		const { x, y } = map.latLngToContainerPoint([marker.lat, marker.lng]);
		const size = map.getSize();
		const m = KEEP_IN_VIEW_MARGIN;
		if (x >= m && x <= size.x - m && y >= m && y <= size.y - m) return;
		map.panTo([marker.lat, marker.lng], { animate: true, duration: 0.3 });
	}, [map, marker]);
	return null;
}

// Map mode tabs, shrunk to fit the card header next to the expand button and
// recoloured to sit on the card: an outlined track instead of the stock grey
// fill, muted labels, and the active tab in the accent colour (the stock dark
// variant's translucent input fill barely separates from the track).
const MAP_TAB_LIST = "h-7 border bg-transparent p-0.5";
const MAP_TAB =
	"text-muted-foreground dark:text-muted-foreground hover:text-foreground px-2 text-xs data-[state=active]:bg-accent dark:data-[state=active]:bg-accent data-[state=active]:text-foreground dark:data-[state=active]:border-transparent data-[state=active]:shadow-none";

function RouteMap({
	track,
	segments,
	marker,
	mode,
	onModeChange,
	expanded,
	onExpandedChange,
}: {
	track: { lat: number; lng: number }[];
	// Grade-coloured pieces of the track; without them it draws in one colour.
	segments?: RouteSegment[];
	marker?: { lat: number; lng: number } | null;
	mode: MapMode;
	onModeChange: (mode: MapMode) => void;
	expanded: boolean;
	onExpandedChange: (value: boolean) => void;
}) {
	const positions: LatLngExpression[] = track.map((point) => [
		point.lat,
		point.lng,
	]);
	const bounds = positions as LatLngBoundsExpression;

	return (
		<Card className="flex h-full flex-col gap-3 overflow-hidden py-4">
			<CardHeader className="flex flex-row items-center justify-between px-4">
				<CardTitle className="text-sm">Route</CardTitle>
				<div className="flex items-center gap-3">
					<Tabs
						value={mode}
						onValueChange={(value) => onModeChange(value as MapMode)}
					>
						<TabsList className={MAP_TAB_LIST} aria-label="Map style">
							<TabsTrigger value="satellite" className={MAP_TAB}>
								Satellite
							</TabsTrigger>
							<TabsTrigger value="terrain" className={MAP_TAB}>
								Terrain
							</TabsTrigger>
							<TabsTrigger value="3d" className={MAP_TAB}>
								3D
							</TabsTrigger>
						</TabsList>
					</Tabs>
					<Button
						variant="ghost"
						size="icon"
						className="text-muted-foreground size-6"
						aria-label={expanded ? "Collapse route" : "Expand route"}
						onClick={() => onExpandedChange(!expanded)}
					>
						{expanded ? <CollapseIcon size={16} /> : <ExpandIcon size={16} />}
					</Button>
				</div>
			</CardHeader>
			<CardContent className="min-h-0 flex-1 px-4">
				<div className="isolate h-full min-h-[320px] overflow-hidden rounded-lg border">
					{mode === "3d" ? (
						<Suspense
							fallback={
								<div className="text-muted-foreground flex h-full items-center justify-center text-sm">
									Loading 3D terrain…
								</div>
							}
						>
							<TerrainRouteMap track={track} segments={segments} marker={marker} />
						</Suspense>
					) : mode === "terrain" ? (
						<Suspense
							fallback={
								<div className="text-muted-foreground flex h-full items-center justify-center text-sm">
									Loading terrain…
								</div>
							}
						>
							<TerrainMap track={track} segments={segments} marker={marker} />
						</Suspense>
					) : (
						<MapContainer
							bounds={bounds}
							boundsOptions={{ padding: [20, 20] }}
							gestureHandling
							className="route-map h-full w-full"
						>
							<TileLayer
								url={STADIA_SATELLITE_TILE_URL}
								detectRetina
								maxNativeZoom={STADIA_MAX_ZOOM}
								attribution={STADIA_ATTRIBUTION}
								zIndex={1}
							/>
							{/* Casing in the page background colour, so the route stands out on
							    any imagery. */}
							<Polyline
								positions={positions}
								pathOptions={{ color: routeCasingColor(), weight: 7, opacity: 0.9 }}
							/>
							{segments?.length ? (
								segments.map((segment, i) => (
									<Polyline
										// Segments are rebuilt wholesale per activity; order is stable.
										// biome-ignore lint/suspicious/noArrayIndexKey: see above
										key={i}
										positions={segment.positions.map((p) => [p.lat, p.lng])}
										pathOptions={{ color: segment.color, weight: 3.5, opacity: 0.95 }}
									/>
								))
							) : (
								<Polyline
									positions={positions}
									pathOptions={{ color: routeColor(), weight: 3.5, opacity: 0.95 }}
								/>
							)}
							{marker && <KeepMarkerInView marker={marker} />}
							{marker && (
								<CircleMarker
									center={[marker.lat, marker.lng]}
									radius={6}
									pathOptions={{
										color: "#fff",
										weight: 2,
										fillColor: routeColor(),
										fillOpacity: 1,
									}}
								/>
							)}
						</MapContainer>
					)}
				</div>
			</CardContent>
		</Card>
	);
}

function mergeStreams(hr: StreamSample[], elevation: StreamSample[]) {
	const points = new Map<
		number,
		{ t: number; hr?: number; elevation?: number }
	>();
	for (const sample of hr) points.set(sample.t, { t: sample.t, hr: sample.v });
	for (const sample of elevation) {
		const point = points.get(sample.t) ?? { t: sample.t };
		point.elevation = sample.v;
		points.set(sample.t, point);
	}
	return [...points.values()].sort((a, b) => a.t - b.t);
}

const streamConfig = {
	hr: { label: "Heart rate", color: HR },
	elevation: { label: "Elevation", color: ELEVATION },
} satisfies ChartConfig;

function StreamChart({
	hr,
	elevation,
	onHover,
	contentClassName,
}: {
	hr: StreamSample[];
	elevation: StreamSample[];
	onHover?: (t: number | null) => void;
	contentClassName?: string;
}) {
	const rows = useMemo(() => mergeStreams(hr, elevation), [hr, elevation]);
	const hasHr = hr.length > 0;
	const hasElevation = elevation.length > 0;
	return (
		<Card className="gap-3 py-4">
			<CardHeader className="px-4">
				<CardTitle className="text-sm">
					{hasElevation ? "Heart rate & elevation" : "Heart rate"}
				</CardTitle>
			</CardHeader>
			<CardContent className={cn("h-[296px] px-4 pb-1", contentClassName)}>
				<ChartContainer config={streamConfig} className="aspect-auto h-full w-full">
					<ComposedChart
						data={rows}
						margin={{ top: 5, right: 2, left: 0 }}
						onMouseMove={(state) => {
							const label = state?.activeLabel;
							onHover?.(label == null ? null : Number(label));
						}}
						onMouseLeave={() => onHover?.(null)}
					>
						<defs>
							<linearGradient id="activity-elevation" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={ELEVATION} stopOpacity={0.35} />
								<stop offset="100%" stopColor={ELEVATION} stopOpacity={0.03} />
							</linearGradient>
							<linearGradient id="activity-hr" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={HR} stopOpacity={0.3} />
								<stop offset="100%" stopColor={HR} stopOpacity={0.03} />
							</linearGradient>
						</defs>
						<CartesianGrid strokeDasharray="3 3" vertical={false} />
						<XAxis
							dataKey="t"
							tickFormatter={elapsed}
							tickLine={false}
							axisLine={false}
							minTickGap={35}
						/>
						<YAxis
							yAxisId="hr"
							width={34}
							tickLine={false}
							axisLine={false}
							hide={!hasHr}
						/>
						<YAxis
							yAxisId="elevation"
							orientation="right"
							width={38}
							tickLine={false}
							axisLine={false}
							hide={!hasElevation}
						/>
						<ChartTooltip
							content={
								<ChartTooltipContent
									hideLabel
									formatter={(value, name) => {
										if (value == null || Number.isNaN(Number(value))) return null;
										const isHr = name === "hr" || name === "Heart rate";
										return (
											<div className="flex w-full items-center justify-between gap-4">
												<span className="text-muted-foreground">
													{isHr ? "Heart rate" : "Elevation"}
												</span>
												<span className="text-foreground font-mono font-medium tabular-nums">
													{Math.round(Number(value))} {isHr ? "bpm" : "m"}
												</span>
											</div>
										);
									}}
								/>
							}
						/>
						{hasElevation && (
							<Area
								yAxisId="elevation"
								type="monotone"
								dataKey="elevation"
								stroke={ELEVATION}
								fill="url(#activity-elevation)"
								dot={false}
								connectNulls
							/>
						)}
						{hasHr &&
							(hasElevation ? (
								<Line
									yAxisId="hr"
									type="monotone"
									dataKey="hr"
									stroke={HR}
									strokeWidth={2}
									dot={false}
									connectNulls
								/>
							) : (
								<Area
									yAxisId="hr"
									type="monotone"
									dataKey="hr"
									stroke={HR}
									fill="url(#activity-hr)"
									strokeWidth={2}
									dot={false}
									connectNulls
								/>
							))}
					</ComposedChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}

function fmtGrade(grade: number): string {
	const rounded = Math.round(grade);
	return `${rounded > 0 ? "+" : ""}${rounded}%`;
}

// Heart rate and elevation against distance (km), from full-resolution samples.
// The grade toggle colours the elevation profile (and, via the parent, the map)
// by steepness; heart rate then steps back to a neutral line so it does not
// read as one more grade band.
function SampleChart({
	points,
	hasHr,
	hasElevation,
	showGrade,
	onShowGradeChange,
	onHover,
	contentClassName,
}: {
	points: SamplePoint[];
	hasHr: boolean;
	hasElevation: boolean;
	showGrade: boolean;
	onShowGradeChange: (value: boolean) => void;
	onHover?: (index: number | null) => void;
	contentClassName?: string;
}) {
	const stops = useMemo(
		() => (showGrade && hasElevation ? profileStops(points) : []),
		[points, showGrade, hasElevation],
	);
	const graded = stops.length > 0;
	const hrColor = graded ? "var(--muted-foreground)" : HR;
	return (
		<Card className="gap-3 py-4">
			<CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 px-4">
				<CardTitle className="text-sm">
					{hasElevation ? "Heart rate & elevation" : "Heart rate"}
				</CardTitle>
				{hasElevation && (
					<div className="flex flex-wrap items-center justify-end gap-3">
						{graded && <GradeLegend />}
						<Button
							variant="ghost"
							size="icon"
							className="size-7"
							aria-label="Colour by grade"
							title="Colour by grade"
							aria-pressed={showGrade}
							onClick={() => onShowGradeChange(!showGrade)}
						>
							<Mountain
								className={cn(
									"size-4",
									showGrade ? "text-foreground" : "text-muted-foreground",
								)}
							/>
						</Button>
					</div>
				)}
			</CardHeader>
			<CardContent className={cn("h-[296px] px-4 pb-1", contentClassName)}>
				<ChartContainer config={streamConfig} className="aspect-auto h-full w-full">
					<ComposedChart
						data={points}
						margin={{ top: 5, right: 2, left: 0 }}
						onMouseMove={(state) =>
							onHover?.(
								typeof state?.activeTooltipIndex === "number"
									? state.activeTooltipIndex
									: null,
							)
						}
						onMouseLeave={() => onHover?.(null)}
					>
						<defs>
							<linearGradient id="activity-elevation" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={ELEVATION} stopOpacity={0.35} />
								<stop offset="100%" stopColor={ELEVATION} stopOpacity={0.03} />
							</linearGradient>
							<linearGradient id="activity-hr" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={HR} stopOpacity={0.3} />
								<stop offset="100%" stopColor={HR} stopOpacity={0.03} />
							</linearGradient>
							{graded && (
								<>
									<linearGradient id="activity-grade-stroke" x1="0" y1="0" x2="1" y2="0">
										{stops.map((stop, i) => (
											// biome-ignore lint/suspicious/noArrayIndexKey: stops are positional
											<stop key={i} offset={stop.offset} stopColor={stop.color} />
										))}
									</linearGradient>
									<linearGradient id="activity-grade-fill" x1="0" y1="0" x2="1" y2="0">
										{stops.map((stop, i) => (
											<stop
												// biome-ignore lint/suspicious/noArrayIndexKey: stops are positional
												key={i}
												offset={stop.offset}
												stopColor={stop.color}
												stopOpacity={0.35}
											/>
										))}
									</linearGradient>
								</>
							)}
						</defs>
						<CartesianGrid strokeDasharray="3 3" vertical={false} />
						<XAxis
							dataKey="d"
							type="number"
							domain={[0, "dataMax"]}
							tickFormatter={(d) => `${Number(d).toFixed(1)}`}
							tickLine={false}
							axisLine={false}
							minTickGap={35}
							unit=" km"
						/>
						<YAxis
							yAxisId="hr"
							width={34}
							tickLine={false}
							axisLine={false}
							hide={!hasHr}
						/>
						<YAxis
							yAxisId="elevation"
							orientation="right"
							width={38}
							tickLine={false}
							axisLine={false}
							hide={!hasElevation}
						/>
						<ChartTooltip
							content={
								<ChartTooltipContent
									labelFormatter={(_, payload) => {
										const point = payload?.[0]?.payload;
										const d = point?.d;
										const t = point?.t;
										const parts = [];
										if (d != null) parts.push(`${Number(d).toFixed(2)} km`);
										// fmtDuration renders a falsy 0 as an em dash, but the
										// first sample is legitimately at 0s.
										if (t != null)
											parts.push(Number(t) === 0 ? "0s" : fmtDuration(Number(t)));
										if (graded && point?.grade != null)
											parts.push(fmtGrade(Number(point.grade)));
										return parts.join(" · ");
									}}
									formatter={(value, name, item) => {
										if (value == null || Number.isNaN(Number(value))) return null;
										const isHr = name === "hr" || name === "Heart rate";
										const row = (label: string, text: string) => (
											<div
												key={label}
												className="flex w-full items-center justify-between gap-4"
											>
												<span className="text-muted-foreground">{label}</span>
												<span className="text-foreground font-mono font-medium tabular-nums">
													{text}
												</span>
											</div>
										);
										if (isHr) return row("Heart rate", `${Math.round(Number(value))} bpm`);
										// Elevation also carries the climbing done up to this point.
										const point = item?.payload as SamplePoint | undefined;
										return (
											<div className="flex w-full flex-col gap-1">
												{row("Elevation", `${Math.round(Number(value))} m`)}
												{point &&
													row(
														"Climbed",
														`+${Math.round(point.ascent)} / −${Math.round(point.descent)} m`,
													)}
											</div>
										);
									}}
								/>
							}
						/>
						{hasElevation && (
							<Area
								yAxisId="elevation"
								type="monotone"
								dataKey="elevation"
								stroke={graded ? "url(#activity-grade-stroke)" : ELEVATION}
								strokeWidth={graded ? 2.5 : 1}
								fill={graded ? "url(#activity-grade-fill)" : "url(#activity-elevation)"}
								dot={false}
								connectNulls
							/>
						)}
						{hasHr &&
							(hasElevation ? (
								<Line
									yAxisId="hr"
									type="monotone"
									dataKey="hr"
									stroke={hrColor}
									strokeWidth={graded ? 1.5 : 2}
									dot={false}
									connectNulls
								/>
							) : (
								<Area
									yAxisId="hr"
									type="monotone"
									dataKey="hr"
									stroke={HR}
									fill="url(#activity-hr)"
									strokeWidth={2}
									dot={false}
									connectNulls
								/>
							))}
					</ComposedChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}

// The page's cards, empty, at their final sizes: shown while the activity loads
// so the layout is already in place when the data fills it.
function ActivityShell() {
	return (
		<div className="space-y-4 p-4" aria-busy="true" aria-label="Loading activity">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
				<Card className="flex-1 lg:min-h-[10rem]" />
				<Card className="aspect-square w-full max-w-[14rem] lg:size-40 lg:max-w-none" />
			</div>
			<div className="grid items-stretch gap-4 lg:grid-cols-2">
				<Card className="min-h-[392px]" />
				<div className="flex min-w-0 flex-col gap-4">
					<Card className="h-[352px]" />
					<Card className="h-40" />
				</div>
			</div>
		</div>
	);
}

function EditableName({
	activity,
	onSave,
}: {
	activity: Activity;
	onSave: ReturnType<typeof useAnnotationSave>;
}) {
	const [name, setName] = useState(activity.name ?? "");
	const dirty = useRef(false);

	useEffect(() => {
		if (!dirty.current) setName(activity.name ?? "");
	}, [activity.name]);

	const isDirty = name !== (activity.name ?? "");
	const confirm = async () => {
		if (!isDirty) return;
		const saved = await onSave({ name: name.trim() ? name : null });
		if (saved) dirty.current = false;
	};

	return (
		<div className="flex min-w-0 items-center gap-2">
			<Input
				aria-label="Activity name"
				className="border-muted-foreground/40 hover:border-muted-foreground/70 focus-visible:border-primary field-sizing-content h-auto w-auto max-w-full min-w-[10ch] rounded-none border-0 border-b border-dashed px-0 text-xl font-semibold shadow-none focus-visible:ring-0 md:text-xl"
				value={name}
				placeholder="Activity name"
				title="Click to edit name"
				onChange={(event) => {
					dirty.current = true;
					setName(event.target.value);
				}}
				onKeyDown={(event) => {
					if (event.key === "Enter") void confirm();
				}}
			/>
			{isDirty && (
				<Button
					type="button"
					size="sm"
					aria-label="Confirm name"
					onClick={() => void confirm()}
					className="shrink-0"
				>
					<Check className="size-4" />
					Save
				</Button>
			)}
		</div>
	);
}

export function ActivityDetail() {
	const { id } = useParams();
	const { data: activity, isPending, isError } = useActivity(id);
	const foodOptions =
		useFoodOptionsQuery().data?.food_options.flatMap((option) =>
			option.value == null ? [] : [option.value],
		) ?? [];
	const save = useAnnotationSave(id ?? "");
	const racesByDay = useRacesByDay();
	const [hoverT, setHoverT] = useState<number | null>(null);
	const [hoverIdx, setHoverIdx] = useState<number | null>(null);
	// Grade colouring is opt-in, switched from the elevation chart.
	const [showGrade, setShowGrade] = useState(false);
	// Shared by the inline map and the expanded view, so the map mode carries over.
	const [mapMode, setMapMode] = useState<MapMode>("terrain");
	const [expanded, setExpanded] = useState(false);
	const { data: samplesData } = useActivitySamples(id);
	const sample = useMemo(
		() => buildSamplePoints(samplesData?.activity_samples ?? []),
		[samplesData],
	);
	const segments = useMemo(
		() =>
			showGrade && sample.hasElevation
				? routeSegments(sample.points, gradeRuns(sample.points))
				: [],
		[sample, showGrade],
	);

	if (isPending) return <ActivityShell />;
	if (isError || !activity)
		return (
			<div className="flex h-full flex-col items-center justify-center gap-4">
				<p className="text-muted-foreground text-sm">Activity not found.</p>
				<Button variant="outline" asChild>
					<Link to="/activities">Back to activities</Link>
				</Button>
			</div>
		);

	const category = categoryOf(activity.activity_type, activity.subtype);

	// Prefer full-resolution samples (distance-scaled chart, full-detail track);
	// fall back to the legacy stream payload for activities predating them.
	const useSamples = sample.points.length > 0;
	const payload = activity.activity_streams[0]?.payload ?? {};
	const streamHr = payload.hr ?? [];
	const streamElevation = payload.elevation ?? [];

	const track = useSamples ? sample.track : (payload.track ?? []);
	const hasMap = track.length > 1;
	const hasChart = useSamples
		? sample.hasHr || sample.hasElevation
		: streamHr.length > 0 || streamElevation.length > 0;

	let hoverMarker: { lat: number; lng: number } | null = null;
	if (useSamples) {
		const point = hoverIdx == null ? null : sample.points[hoverIdx];
		hoverMarker =
			point?.lat != null && point.lng != null
				? { lat: point.lat, lng: point.lng }
				: null;
	} else {
		// Stream points carry no timestamps, so approximate the hovered fix by
		// mapping the hovered elapsed time onto the thinned track by fraction.
		const maxT = Math.max(
			streamHr.at(-1)?.t ?? 0,
			streamElevation.at(-1)?.t ?? 0,
		);
		hoverMarker =
			hoverT != null && track.length > 0 && maxT > 0
				? (track[
						Math.min(
							track.length - 1,
							Math.max(0, Math.round((hoverT / maxT) * (track.length - 1))),
						)
					] ?? null)
				: null;
	}

	// The map and chart render inline and again, larger, in the expanded view.
	const routeMap = (isExpanded: boolean) => (
		<RouteMap
			track={track}
			segments={useSamples ? segments : undefined}
			marker={hoverMarker}
			mode={mapMode}
			onModeChange={setMapMode}
			expanded={isExpanded}
			onExpandedChange={setExpanded}
		/>
	);
	const chart = (contentClassName?: string) =>
		hasChart &&
		(useSamples ? (
			<SampleChart
				points={sample.points}
				showGrade={showGrade}
				onShowGradeChange={setShowGrade}
				hasHr={sample.hasHr}
				hasElevation={sample.hasElevation}
				onHover={setHoverIdx}
				contentClassName={contentClassName}
			/>
		) : (
			<StreamChart
				hr={streamHr}
				elevation={streamElevation}
				onHover={setHoverT}
				contentClassName={contentClassName}
			/>
		));

	return (
		<div className="space-y-4 p-4">
			{hasMap && (
				<Dialog open={expanded} onOpenChange={setExpanded}>
					<DialogContent
						showCloseButton={false}
						className="flex h-[calc(100svh-4rem)] w-[calc(100vw-4rem)] max-w-none flex-col gap-4 border-0 bg-transparent p-0 shadow-none sm:max-w-none"
					>
						<DialogHeader className="sr-only">
							<DialogTitle>Route and profile</DialogTitle>
						</DialogHeader>
						<div className="min-h-0 flex-1">{routeMap(true)}</div>
						{chart("h-[28svh]")}
					</DialogContent>
				</Dialog>
			)}
			<div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
				<div className="flex-1 lg:min-h-[10rem]">
					<ActivitySummary
						activity={activity}
						racesByDay={racesByDay}
						name={
							<EditableName
								key={String(activity.id)}
								activity={activity}
								onSave={save}
							/>
						}
					/>
				</div>
				{activity.start_time && (
					<DaySleepPanel
						date={dayKey(new Date(activity.start_time))}
						className="w-full max-w-[14rem] lg:size-40 lg:max-w-none"
					/>
				)}
			</div>
			{/* Map fills the left column, matching the height of the chart and notes
			    cards stacked beside it. Without a map (climbing, gym) the chart and
			    notes sit side by side instead. */}
			<div
				className={cn(
					"grid gap-4",
					hasMap || hasChart || category === "strength"
						? "lg:grid-cols-2"
						: "lg:w-1/2",
					hasMap ? "items-stretch" : "items-start",
				)}
			>
				{hasMap && routeMap(false)}
				<div className={hasMap ? "flex min-w-0 flex-col gap-4" : "contents"}>
					{chart()}
					<Card className="gap-4 py-4">
						<CardHeader className="px-6">
							<CardTitle className="text-sm">Notes & annotations</CardTitle>
						</CardHeader>
						<CardContent className="px-6">
							{(() => {
								const shoeSport =
									category === "running" ||
									category === "hiking" ||
									category === "skiing" ||
									category === "climbing";
								const needsShoe = shoeRequired(
									category,
									activity.start_time?.slice(0, 10) ?? "",
								);
								const shoe = shoeSport ? (
									<ShoeField activity={activity} sport={category} onSave={save} required={needsShoe} />
								) : null;

								if (category === "running") {
									return (
										<div className="space-y-3">
											<RunningAnnotation
												activity={activity}
												foodOptions={foodOptions}
												onSave={save}
											/>
											{shoe}
										</div>
									);
								}
								if (category === "climbing") {
									return (
										<div className="space-y-3">
											<ClimbingAnnotation activity={activity} onSave={save} />
											{shoe}
										</div>
									);
								}
								if (category === "strength") {
									return <StrengthAnnotation activity={activity} onSave={save} />;
								}
								if (shoe) return shoe;
								return (
									<p className="text-muted-foreground text-sm">
										No annotations for this activity type yet.
									</p>
								);
							})()}
						</CardContent>
					</Card>
					{category === "strength" && <MuscleMapCard activity={activity} />}
				</div>
			</div>
		</div>
	);
}
