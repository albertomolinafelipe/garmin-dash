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
	ZoomControl,
	useMap,
} from "react-leaflet";

import "@/lib/leaflet-gesture";
import {
	Area,
	CartesianGrid,
	ComposedChart,
	Line,
	ReferenceArea,
	ReferenceLine,
	XAxis,
	YAxis,
} from "recharts";

import { DaySleepPanel } from "@/components/day-sleep-panel";
import { SaveSegmentRow } from "@/components/save-segment-button";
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
import { Card, CardContent } from "@/components/ui/card";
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
	SELECTION_COLOR,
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
import {
	type RangeStats,
	type SamplePoint,
	buildSamplePoints,
	kmMarks,
	rangeStats,
} from "@/lib/samples";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { canHaveSegments } from "@/lib/segments";

const HR = "#E46876";
const ExpandIcon = iconifyIcon("mdi:arrow-expand");
const CollapseIcon = iconifyIcon("mdi:arrow-collapse");
const ELEVATION = "#7AA89F";
const SELECTION = SELECTION_COLOR;
// Chart tooltips in the card/popover surface rather than the stock page
// background, which in dark mode is near-black against the grey cards.
const TOOLTIP_CLASS =
	"bg-popover text-popover-foreground border-border shadow-md";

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
const MAP_TAB_LIST = "bg-background/90 h-7 border p-0.5 shadow-sm backdrop-blur";
const MAP_TAB =
	"text-muted-foreground dark:text-muted-foreground hover:text-foreground px-2 text-xs data-[state=active]:bg-accent dark:data-[state=active]:bg-accent data-[state=active]:text-foreground dark:data-[state=active]:border-transparent data-[state=active]:shadow-none";

function RouteMap({
	track,
	segments,
	marker,
	range,
	mode,
	onModeChange,
	expanded,
	onExpandedChange,
	showGrade,
	onShowGradeChange,
}: {
	track: { lat: number; lng: number }[];
	// Grade-coloured pieces of the track; without them it draws in one colour.
	segments?: RouteSegment[];
	marker?: { lat: number; lng: number } | null;
	// Stretch of track selected on the profile, drawn highlighted over the route.
	range?: { lat: number; lng: number }[] | null;
	mode: MapMode;
	onModeChange: (mode: MapMode) => void;
	expanded: boolean;
	onExpandedChange: (value: boolean) => void;
	// Grade colouring for the map and the elevation profile; the toggle is
	// hidden when there is no elevation to grade.
	showGrade?: boolean;
	onShowGradeChange?: (value: boolean) => void;
}) {
	const positions: LatLngExpression[] = track.map((point) => [
		point.lat,
		point.lng,
	]);
	const bounds = positions as LatLngBoundsExpression;

	return (
		<Card className="flex h-full flex-col overflow-hidden py-4">
			<CardContent className="min-h-0 flex-1 px-4">
				<div className="relative isolate h-full min-h-[320px] overflow-hidden rounded-lg border">
				{/* Map controls float over the map's top-left corner; the maps keep
				    their own zoom buttons top-right, clear of these. z-index beats
				    Leaflet's panes (up to 1000) inside this isolated stack. */}
				<div className="absolute top-2 left-2 z-[1100] flex items-center gap-1.5">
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
						className="bg-background/90 text-muted-foreground hover:text-foreground size-7 border shadow-sm backdrop-blur"
						aria-label={expanded ? "Collapse route" : "Expand route"}
						onClick={() => onExpandedChange(!expanded)}
					>
						{expanded ? <CollapseIcon size={16} /> : <ExpandIcon size={16} />}
					</Button>
					{onShowGradeChange && (
						<Button
							variant="ghost"
							size="icon"
							className="bg-background/90 hover:text-foreground size-7 border shadow-sm backdrop-blur"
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
					)}
				</div>
					{mode === "3d" ? (
						<Suspense
							fallback={
								<div className="text-muted-foreground flex h-full items-center justify-center text-sm">
									Loading 3D terrain…
								</div>
							}
						>
							<TerrainRouteMap
								track={track}
								segments={segments}
								marker={marker}
								range={range}
							/>
						</Suspense>
					) : mode === "terrain" ? (
						<Suspense
							fallback={
								<div className="text-muted-foreground flex h-full items-center justify-center text-sm">
									Loading terrain…
								</div>
							}
						>
							<TerrainMap
								track={track}
								segments={segments}
								marker={marker}
								range={range}
							/>
						</Suspense>
					) : (
						<MapContainer
							bounds={bounds}
							boundsOptions={{ padding: [20, 20] }}
							gestureHandling
							zoomControl={false}
							className="route-map h-full w-full"
						>
							<ZoomControl position="topright" />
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
							{range && (
								<Polyline
									positions={range.map((p) => [p.lat, p.lng])}
									pathOptions={{ color: SELECTION_COLOR, weight: 3.5, opacity: 1 }}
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

// The y axes start at 0, whose label only crowds the x-axis labels below it.
function hideZero(value: number): string {
	return value === 0 ? "" : String(value);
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
	className,
}: {
	hr: StreamSample[];
	elevation: StreamSample[];
	onHover?: (t: number | null) => void;
	contentClassName?: string;
	className?: string;
}) {
	const rows = useMemo(() => mergeStreams(hr, elevation), [hr, elevation]);
	const hasHr = hr.length > 0;
	const hasElevation = elevation.length > 0;
	return (
		<Card className={cn("gap-3 py-4", className)}>
			<CardContent className={cn("relative h-[296px] px-4 pb-1", contentClassName)}>
				<ChartContainer
					config={streamConfig}
					className="absolute inset-x-4 top-0 bottom-1 aspect-auto"
				>
					<ComposedChart
						data={rows}
						margin={{ top: 10, right: 2, left: 0 }}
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
							tickMargin={8}
						/>
						<YAxis
							yAxisId="hr"
							width={34}
							tickFormatter={hideZero}
							tickLine={false}
							axisLine={false}
							hide={!hasHr}
						/>
						<YAxis
							yAxisId="elevation"
							orientation="right"
							width={38}
							tickFormatter={hideZero}
							tickLine={false}
							axisLine={false}
							hide={!hasElevation}
						/>
						<ChartTooltip
							content={
								<ChartTooltipContent
									className={TOOLTIP_CLASS}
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

function fmtPace(seconds: number, km: number): string {
	const perKm = Math.round(seconds / km);
	return `${Math.floor(perKm / 60)}:${String(perKm % 60).padStart(2, "0")}`;
}

interface RangeRow {
	label: string;
	icon: typeof Route;
	value: string;
	unit?: string;
}

// A range's totals, each with the icon the activity summary uses for it, so
// they read without names. The label stays for hover titles and screen readers.
function rangeRows(stats: RangeStats): RangeRow[] {
	const rows: RangeRow[] = [
		{
			label: "Distance",
			icon: Route,
			value: stats.distanceKm.toFixed(2),
			unit: "km",
		},
		{
			label: "Time",
			icon: Clock3,
			value: stats.seconds === 0 ? "0s" : fmtDuration(stats.seconds),
		},
	];
	if (stats.distanceKm > 0.01 && stats.seconds > 0)
		rows.push({
			label: "Pace",
			icon: Gauge,
			value: fmtPace(stats.seconds, stats.distanceKm),
			unit: "/km",
		});
	if (stats.avgHr != null)
		rows.push({
			label: "Heart rate (avg / max)",
			icon: Heart,
			value: `${Math.round(stats.avgHr)} / ${Math.round(stats.maxHr ?? 0)}`,
			unit: "bpm",
		});
	if (stats.elevationChange != null)
		rows.push({
			label: "Climbed / descended",
			icon: Mountain,
			value: `+${Math.round(stats.ascent)} / −${Math.round(stats.descent)}`,
			unit: "m",
		});
	return rows;
}

// The totals as one line of icon + value pairs, styled like the activity
// summary's stats: semibold tabular numbers with a muted unit. Everything is
// leading-none and centred so icon and text share one midline.
function RangeRowItems({ stats }: { stats: RangeStats }) {
	return rangeRows(stats).map(({ label, icon: Icon, value, unit }) => (
		<span
			key={label}
			className="flex items-center gap-1.5 leading-none whitespace-nowrap"
			title={label}
		>
			<Icon className="text-muted-foreground size-3.5 shrink-0" />
			<span className="sr-only">{label}</span>
			<span className="font-semibold tabular-nums">{value}</span>
			{unit && <span className="text-muted-foreground -ml-0.5">{unit}</span>}
		</span>
	));
}

// Tooltip shown while a range is being picked: totals from the first click to
// the cursor, in the tooltip's own frame.
function RangeTooltip({ stats }: { stats: RangeStats | null }) {
	if (!stats) return null;
	return (
		<div
			className={cn(
				"flex items-center gap-3 rounded-lg border px-2.5 py-1.5 text-xs",
				TOOLTIP_CLASS,
			)}
		>
			<RangeRowItems stats={stats} />
		</div>
	);
}

// Heart rate and elevation against distance (km), from full-resolution samples.
// The grade toggle colours the elevation profile (and, via the parent, the map)
// by steepness; heart rate then steps back to a neutral line so it does not
// read as one more grade band.
const CHART_MARGIN = { top: 10, right: 2, left: 0 };
const Y_AXIS_HR_WIDTH = 34;
const Y_AXIS_ELEVATION_WIDTH = 38;

function SampleChart({
	points,
	hasHr,
	hasElevation,
	showGrade,
	onHover,
	anchor,
	onAnchorChange,
	selection,
	onSelectionChange,
	segmentActivityId,
	contentClassName,
	className,
}: {
	points: SamplePoint[];
	hasHr: boolean;
	hasElevation: boolean;
	showGrade: boolean;
	onHover?: (index: number | null) => void;
	// Range picking is owned by the page, so the map can draw the range and the
	// inline and expanded charts share it. Both are indices into `points`.
	anchor: number | null;
	onAnchorChange: (index: number | null) => void;
	selection: [number, number] | null;
	onSelectionChange: (range: [number, number] | null) => void;
	// Set when the activity can hold segments: the selection row then offers to
	// save the range as one.
	segmentActivityId?: string | null;
	contentClassName?: string;
	className?: string;
}) {
	const stops = useMemo(
		() => (showGrade && hasElevation ? profileStops(points) : []),
		[points, showGrade, hasElevation],
	);
	const graded = stops.length > 0;
	const hrColor = graded ? "var(--muted-foreground)" : HR;

	// Click once to drop an anchor, again to close the range. While only the
	// anchor is down the tooltip shows totals up to the cursor; a closed range
	// stays shaded with its totals above the chart until cleared or replaced.
	const [hoverIdx, setHoverIdx] = useState<number | null>(null);
	const setAnchor = onAnchorChange;
	const setSelection = onSelectionChange;
	const onChartClick = (index: number | null) => {
		if (index == null) return;
		if (anchor == null) {
			setAnchor(index);
			setSelection(null);
		} else {
			// Clicking the anchor again cancels rather than making an empty range.
			if (index !== anchor) setSelection([anchor, index]);
			setAnchor(null);
		}
	};
	const pending =
		anchor != null && hoverIdx != null ? rangeStats(points, anchor, hoverIdx) : null;
	const selected = selection ? rangeStats(points, ...selection) : null;
	const shaded: [number, number] | null =
		selection ?? (anchor != null ? [anchor, hoverIdx ?? anchor] : null);
	// Stationary sessions (gym, bouldering) record distance as 0 or nothing, so a
	// distance axis would stack every sample on x=0. Plot those against time.
	const byTime = (points.at(-1)?.d ?? 0) <= 0;
	const xKey = byTime ? "t" : "d";
	const marks = useMemo(
		() => (byTime ? [] : kmMarks(points.at(-1)?.d ?? 0)),
		[points, byTime],
	);
	// Where the plot area sits inside CardContent, mirroring the chart's layout:
	// the chart box is inset 16px (inset-x-4) and 4px from the bottom (bottom-1);
	// inside it the y axes take their widths and the x axis its default 30px plus
	// recharts' default 5px bottom margin. Bottom gets 8px of breathing room.
	const plotInset = {
		left: 16 + (hasHr ? Y_AXIS_HR_WIDTH : 0),
		right: 16 + CHART_MARGIN.right + (hasElevation ? Y_AXIS_ELEVATION_WIDTH : 0),
		bottom: 4 + 5 + 30 + 8,
	};

	return (
		<Card className={cn("gap-3 py-4", className)}>
			<CardContent className={cn("relative h-[296px] px-4 pb-1", contentClassName)}>
				{/* Overlays float over the plot so showing or hiding them never
				    resizes the chart. */}
				{graded && (
					<div
						className="bg-card/90 absolute top-0 z-10 rounded-md border px-2 pt-1.5 backdrop-blur"
						style={{ right: plotInset.right }}
					>
						<GradeLegend />
					</div>
				)}
				{selected && (
					// Spans the plot area itself (between the axes, above the x-axis
					// labels), so the row centres on the plot rather than the card.
					<div
						className="pointer-events-none absolute z-10 flex justify-center"
						style={plotInset}
					>
						<div
							className={cn(
								"bg-card/90 border-border/50 pointer-events-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-lg border py-1.5 pl-3 text-xs shadow-xl backdrop-blur",
								segmentActivityId ? "pr-1.5" : "pr-3",
							)}
						>
							{selection && segmentActivityId ? (
								// Keyed by the range, so picking a new one leaves naming mode.
								<SaveSegmentRow
									key={selection.join("-")}
									activityId={segmentActivityId}
									fromS={points[Math.min(...selection)].t}
									toS={points[Math.max(...selection)].t}
									distanceKm={selected.distanceKm}
									onSaved={() => setSelection(null)}
								>
									<RangeRowItems stats={selected} />
								</SaveSegmentRow>
							) : (
								<RangeRowItems stats={selected} />
							)}
						</div>
					</div>
				)}
				<ChartContainer
					config={streamConfig}
					// Absolute, so the content box can be sized by flex or a fixed height.
					className="absolute inset-x-4 top-0 bottom-1 aspect-auto cursor-crosshair"
				>
					<ComposedChart
						data={points}
						margin={CHART_MARGIN}
						onMouseMove={(state) => {
							const index =
								typeof state?.activeTooltipIndex === "number"
									? state.activeTooltipIndex
									: null;
							setHoverIdx(index);
							onHover?.(index);
						}}
						onMouseLeave={() => {
							setHoverIdx(null);
							onHover?.(null);
						}}
						onClick={(state) =>
							onChartClick(
								typeof state?.activeTooltipIndex === "number"
									? state.activeTooltipIndex
									: null,
							)
						}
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
							dataKey={xKey}
							type="number"
							domain={[0, "dataMax"]}
							tickFormatter={(x) =>
								byTime
									? `${Math.round(Number(x) / 60)}`
									: `${Number(x).toFixed(1)}`
							}
							tickLine={false}
							axisLine={false}
							minTickGap={35}
							tickMargin={8}
							unit={byTime ? " min" : " km"}
						/>
						<YAxis
							yAxisId="hr"
							width={Y_AXIS_HR_WIDTH}
							tickFormatter={hideZero}
							tickLine={false}
							axisLine={false}
							hide={!hasHr}
						/>
						<YAxis
							yAxisId="elevation"
							orientation="right"
							width={Y_AXIS_ELEVATION_WIDTH}
							tickFormatter={hideZero}
							tickLine={false}
							axisLine={false}
							hide={!hasElevation}
						/>
						{marks.map((km) => (
							<ReferenceLine
								key={km}
								x={km}
								yAxisId="hr"
								stroke="var(--muted-foreground)"
								strokeOpacity={0.18}
								strokeDasharray="2 4"
								ifOverflow="hidden"
							/>
						))}
						{/* The range in the same yellow as on the map: a faint tint with a thin
						    line at each end. */}
						{shaded && (
							<ReferenceArea
								x1={points[shaded[0]]?.[xKey]}
								x2={points[shaded[1]]?.[xKey]}
								yAxisId="hr"
								fill={SELECTION}
								fillOpacity={0.1}
								strokeOpacity={0}
								ifOverflow="hidden"
							/>
						)}
						{shaded?.map((index, i) => (
							<ReferenceLine
								// biome-ignore lint/suspicious/noArrayIndexKey: start and end
								key={i}
								x={points[index]?.[xKey]}
								yAxisId="hr"
								stroke={SELECTION}
								strokeOpacity={0.8}
								strokeWidth={1}
								ifOverflow="hidden"
							/>
						))}
						<ChartTooltip
							content={
								anchor != null ? (
									<RangeTooltip stats={pending} />
								) : (
								<ChartTooltipContent
									className={TOOLTIP_CLASS}
									labelFormatter={(_, payload) => {
										const point = payload?.[0]?.payload;
										const d = point?.d;
										const t = point?.t;
										const parts = [];
										if (d != null && !byTime)
											parts.push(`${Number(d).toFixed(2)} km`);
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
								)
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
								// Recharts replays the draw-in animation whenever the chart
								// resizes, which the header does as the selection text changes.
								isAnimationActive={false}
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
									isAnimationActive={false}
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
									isAnimationActive={false}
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
		<div
			className="flex flex-col gap-4 p-4 lg:min-h-svh"
			aria-busy="true"
			aria-label="Loading activity"
		>
			<div className="flex shrink-0 flex-col gap-4 lg:flex-row lg:items-stretch">
				<Card className="flex-1 lg:min-h-[10rem]" />
				<Card className="aspect-square w-full max-w-[14rem] lg:size-40 lg:max-w-none" />
			</div>
			<div className="grid items-stretch gap-4 lg:flex-1 lg:grid-cols-2">
				<Card className="min-h-[392px]" />
				<div className="flex min-w-0 flex-col gap-4">
					<Card className="h-[328px] lg:h-auto lg:min-h-[232px] lg:flex-1" />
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

	// A range picked on the profile: `anchor` after the first click, then
	// `selection` after the second. Indices into sample.points.
	const [anchor, setAnchor] = useState<number | null>(null);
	const [selection, setSelection] = useState<[number, number] | null>(null);
	// Indices only mean something for the points they were picked on.
	// biome-ignore lint/correctness/useExhaustiveDependencies: reset on new points
	useEffect(() => {
		setAnchor(null);
		setSelection(null);
	}, [sample]);
	useEffect(() => {
		if (anchor == null && selection == null) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setAnchor(null);
			setSelection(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [anchor, selection]);
	// The stretch of track to highlight: the closed range, or while picking, the
	// anchor to the hovered point.
	const rangeStart =
		selection?.[0] ?? (anchor != null && hoverIdx != null ? anchor : null);
	const rangeEnd =
		selection?.[1] ?? (anchor != null && hoverIdx != null ? hoverIdx : null);
	const rangeTrack = useMemo(() => {
		if (rangeStart == null || rangeEnd == null) return null;
		const from = Math.min(rangeStart, rangeEnd);
		const to = Math.max(rangeStart, rangeEnd);
		const track = sample.points
			.slice(from, to + 1)
			.flatMap((p) =>
				p.lat != null && p.lng != null ? [{ lat: p.lat, lng: p.lng }] : [],
			);
		return track.length > 1 ? track : null;
	}, [sample, rangeStart, rangeEnd]);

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
			range={useSamples ? rangeTrack : null}
			mode={mapMode}
			onModeChange={setMapMode}
			expanded={isExpanded}
			onExpandedChange={setExpanded}
			showGrade={showGrade}
			onShowGradeChange={
				useSamples && sample.hasElevation ? setShowGrade : undefined
			}
		/>
	);
	const chart = (contentClassName?: string, className?: string) =>
		hasChart &&
		(useSamples ? (
			<SampleChart
				points={sample.points}
				showGrade={showGrade}
				hasHr={sample.hasHr}
				hasElevation={sample.hasElevation}
				onHover={setHoverIdx}
				anchor={anchor}
				onAnchorChange={setAnchor}
				selection={selection}
				onSelectionChange={setSelection}
				segmentActivityId={canHaveSegments(category) ? id : null}
				contentClassName={contentClassName}
				className={className}
			/>
		) : (
			<StreamChart
				hr={streamHr}
				elevation={streamElevation}
				onHover={setHoverT}
				contentClassName={contentClassName}
				className={className}
			/>
		));

	// On wide screens the page fills at least the window: the chart card takes
	// the height the summary and notes leave over, so the window size sets the
	// chart height. Narrow screens stack the cards at fixed heights.
	return (
		<div className="flex flex-col gap-4 p-4 lg:min-h-svh">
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
			<div className="flex shrink-0 flex-col gap-4 lg:flex-row lg:items-stretch">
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
					hasMap && "lg:flex-1",
					hasMap || hasChart || category === "strength"
						? "lg:grid-cols-2"
						: "lg:w-1/2",
					hasMap ? "items-stretch" : "items-start",
				)}
			>
				{hasMap && routeMap(false)}
				<div className={hasMap ? "flex min-w-0 flex-col gap-4" : "contents"}>
					{hasMap ? (
						chart("lg:h-auto lg:min-h-[200px] lg:flex-1", "lg:flex-1")
					) : category === "strength" ? (
						// Muscle map stacks under the chart in the left column, rather than
						// starting a new grid row below the (often taller) exercise card.
						<div className="flex min-w-0 flex-col gap-4">
							{chart()}
							<MuscleMapCard activity={activity} />
						</div>
					) : (
						chart()
					)}
					<Card className="gap-4 py-4">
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
					{hasMap && category === "strength" && (
						<MuscleMapCard activity={activity} />
					)}
				</div>
			</div>
		</div>
	);
}
