import { lazy, Suspense, useEffect, useState } from "react";
import { ChevronDown, Mountain } from "lucide-react";
import type { LatLngBoundsExpression, LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import {
	CircleMarker,
	MapContainer,
	Polyline,
	TileLayer,
	ZoomControl,
	useMap,
} from "react-leaflet";

import "@/lib/leaflet-gesture";
import { MapSegments } from "@/components/segments/map-segments";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { iconifyIcon } from "@/lib/activity-types";
import type { RouteSegment } from "@/lib/grade";
import { KEEP_IN_VIEW_MARGIN } from "@/lib/keep-in-view";
import {
	STADIA_ATTRIBUTION,
	STADIA_MAX_ZOOM,
	routeCasingColor,
	routeColor,
	SELECTION_COLOR,
	STADIA_SATELLITE_TILE_URL,
} from "@/lib/map-tiles";
import { cn } from "@/lib/utils";

const TerrainRouteMap = lazy(() =>
	import("@/components/TerrainRouteMap").then((m) => ({
		default: m.TerrainRouteMap,
	})),
);
const TerrainMap = lazy(() =>
	import("@/components/TerrainMap").then((m) => ({ default: m.TerrainMap })),
);

const ExpandIcon = iconifyIcon("mdi:arrow-expand");
const CollapseIcon = iconifyIcon("mdi:arrow-collapse");

// Satellite: Stadia imagery (Leaflet). Terrain: flat topo map with hillshade and
// contours (MapLibre). 3D: MapTiler outdoor style with 3D terrain.
export type MapMode = "satellite" | "terrain" | "3d";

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

// Leaflet measures its container once (and on window resize), so a container
// that changes size on its own, like the expanded view's map growing while
// the profile below it collapses, leaves grey gaps. Re-measure on every
// resize, at most once per frame, keeping the map centred as it grows.
function FollowContainerSize() {
	const map = useMap();
	useEffect(() => {
		if (typeof ResizeObserver === "undefined") return;
		let frame = 0;
		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => map.invalidateSize({ animate: false }));
		});
		observer.observe(map.getContainer());
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, [map]);
	return null;
}

// Map mode tabs, shrunk to fit the card header next to the expand button and
// recoloured to sit on the card: an outlined track instead of the stock grey
// fill, muted labels, and the active tab in the accent colour (the stock dark
// variant's translucent input fill barely separates from the track).
const MAP_TAB_LIST = "bg-background/90 h-7 border p-0.5 shadow-sm backdrop-blur";
const MAP_TAB =
	"text-muted-foreground dark:text-muted-foreground hover:text-foreground px-2 text-xs data-[state=active]:bg-accent dark:data-[state=active]:bg-accent data-[state=active]:text-foreground dark:data-[state=active]:border-transparent data-[state=active]:shadow-none";

// The route map used by the activity and segment pages: satellite, terrain and
// 3D modes, with optional expand and grade toggles floating over the map.
export function RouteMap({
	track,
	segments,
	marker,
	range: selectedRange,
	segmentActivityId,
	mode,
	onModeChange,
	expanded,
	onExpandedChange,
	showGrade,
	onShowGradeChange,
	profileCollapsed,
	onProfileCollapsedChange,
	profileId,
	className,
}: {
	track: { lat: number; lng: number }[];
	// Grade-coloured pieces of the track; without them it draws in one colour.
	segments?: RouteSegment[];
	marker?: { lat: number; lng: number } | null;
	// Stretch of track selected on the profile, drawn highlighted over the route.
	range?: { lat: number; lng: number }[] | null;
	segmentActivityId?: string;
	mode: MapMode;
	onModeChange: (mode: MapMode) => void;
	// The expand button shows only when the page offers an expanded view.
	expanded?: boolean;
	onExpandedChange?: (value: boolean) => void;
	// Grade colouring for the map and the elevation profile; the toggle is
	// hidden when there is no elevation to grade.
	showGrade?: boolean;
	onShowGradeChange?: (value: boolean) => void;
	// Hides the profile below the map so the map can take the full height; the
	// toggle shows only when the page lays a profile out under the map.
	profileCollapsed?: boolean;
	onProfileCollapsedChange?: (value: boolean) => void;
	// Id of the collapsible profile region, for the toggle's aria-controls.
	profileId?: string;
	className?: string;
}) {
	const [preview, setPreview] = useState<typeof selectedRange>(null);
	const range = preview ?? selectedRange;
	const positions: LatLngExpression[] = track.map((point) => [
		point.lat,
		point.lng,
	]);
	const bounds = positions as LatLngBoundsExpression;

	return (
		<Card className={cn("flex h-full flex-col overflow-hidden py-4", className)}>
			<CardContent className="min-h-0 flex-1 px-4">
				<div className="@container relative isolate h-full min-h-[320px] overflow-hidden rounded-lg border">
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
						{onExpandedChange && (
							<Button
								variant="ghost"
								size="icon"
								className="bg-background/90 text-muted-foreground hover:text-foreground size-7 border shadow-sm backdrop-blur"
								aria-label={expanded ? "Collapse route" : "Expand route"}
								onClick={() => onExpandedChange(!expanded)}
							>
								{expanded ? <CollapseIcon size={16} /> : <ExpandIcon size={16} />}
							</Button>
						)}
						{onShowGradeChange && (
							<Button
								variant="ghost"
								size="icon"
								className="bg-background/90 text-muted-foreground hover:text-foreground aria-pressed:text-foreground size-7 border shadow-sm backdrop-blur"
								aria-label="Colour by grade"
								title="Colour by grade"
								aria-pressed={showGrade}
								onClick={() => onShowGradeChange(!showGrade)}
							>
								<Mountain className="size-4" fill={showGrade ? "currentColor" : "none"} />
							</Button>
						)}
						{segmentActivityId && (
							<MapSegments
								key={segmentActivityId}
								activityId={segmentActivityId}
								onPreview={setPreview}
							/>
						)}
						{onProfileCollapsedChange && (
							<Button
								variant="ghost"
								size="icon"
								className="bg-background/90 text-muted-foreground hover:text-foreground size-7 border shadow-sm backdrop-blur"
								aria-label={profileCollapsed ? "Show profile" : "Hide profile"}
								title={profileCollapsed ? "Show profile" : "Hide profile"}
								aria-expanded={!profileCollapsed}
								aria-controls={profileId}
								onClick={() => onProfileCollapsedChange(!profileCollapsed)}
							>
								{/* One chevron that turns over in step with the profile's
								    collapse, rather than swapping icons. */}
								<ChevronDown
									className={cn(
										"size-4 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
										profileCollapsed && "rotate-180",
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
							<FollowContainerSize />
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
