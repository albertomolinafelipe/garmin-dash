import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Check, Mountain, } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { Link, useParams } from "react-router-dom";
import { CircleMarker, MapContainer, Polyline, TileLayer } from "react-leaflet";
import "@/lib/leaflet-gesture";
import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis, } from "recharts";
import { DaySleepPanel } from "@/components/day-sleep-panel";
import { ActivitySummary } from "@/components/activity-summary";
import { GradeLegend } from "@/components/grade-legend";
import { ClimbingAnnotation } from "@/components/annotations/ClimbingAnnotation";
import { RunningAnnotation } from "@/components/annotations/RunningAnnotation";
import { ShoeField } from "@/components/annotations/shoe-field";
import { StrengthAnnotation } from "@/components/annotations/StrengthAnnotation";
import { useAnnotationSave } from "@/components/annotations/use-annotation-save";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
const TerrainRouteMap = lazy(() => import("@/components/TerrainRouteMap").then((m) => ({
    default: m.TerrainRouteMap,
})));
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart";
import { useFoodOptionsQuery } from "@/graphql/hooks";
import { categoryOf, iconifyIcon, shoeRequired, } from "@/lib/activity-types";
import { dayKey, fmtDuration } from "@/lib/format";
import { STADIA_ATTRIBUTION, STADIA_MAX_ZOOM, routeCasingColor, routeColor, STADIA_SATELLITE_TILE_URL, } from "@/lib/map-tiles";
import { cn } from "@/lib/utils";
import { useActivity, useActivitySamples, useRacesByDay, } from "@/lib/queries";
import { gradeRuns, profileStops, routeSegments, } from "@/lib/grade";
import { buildSamplePoints } from "@/lib/samples";
const HR = "#E46876";
const ExpandIcon = iconifyIcon("mdi:arrow-expand");
const CollapseIcon = iconifyIcon("mdi:arrow-collapse");
const ELEVATION = "#7AA89F";
function elapsed(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours ? `${hours}:${String(minutes).padStart(2, "0")}` : `${minutes}m`;
}
// Header controls follow the Analysis panels: ghost buttons in muted text that
// switch to the foreground colour when on, rather than outlined boxes.
const SEGMENT = "text-muted-foreground hover:text-foreground h-6 px-1.5 text-xs data-[state=on]:bg-transparent data-[state=on]:text-foreground";
function RouteMap({ track, segments, marker, mode, onModeChange, expanded, onExpandedChange, }) {
    const positions = track.map((point) => [
        point.lat,
        point.lng,
    ]);
    const bounds = positions;
    return (_jsxs(Card, { className: "flex h-full flex-col gap-3 overflow-hidden py-4", children: [_jsxs(CardHeader, { className: "flex flex-row items-center justify-between px-4", children: [_jsx(CardTitle, { className: "text-sm", children: "Route" }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsxs(ToggleGroup, { type: "single", value: mode, onValueChange: (value) => value && onModeChange(value), className: "gap-0", children: [_jsx(ToggleGroupItem, { value: "2d", className: SEGMENT, children: "2D" }), _jsx(ToggleGroupItem, { value: "3d", className: SEGMENT, children: "3D" })] }), _jsx(Button, { variant: "ghost", size: "icon", className: "text-muted-foreground size-6", "aria-label": expanded ? "Collapse route" : "Expand route", onClick: () => onExpandedChange(!expanded), children: expanded ? _jsx(CollapseIcon, { size: 16 }) : _jsx(ExpandIcon, { size: 16 }) })] })] }), _jsx(CardContent, { className: "min-h-0 flex-1 px-4", children: _jsx("div", { className: "isolate h-full min-h-[320px] overflow-hidden rounded-lg border", children: mode === "3d" ? (_jsx(Suspense, { fallback: _jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: "Loading 3D terrain\u2026" }), children: _jsx(TerrainRouteMap, { track: track, segments: segments, marker: marker }) })) : (_jsxs(MapContainer, { bounds: bounds, boundsOptions: { padding: [20, 20] }, gestureHandling: true, className: "route-map h-full w-full", children: [_jsx(TileLayer, { url: STADIA_SATELLITE_TILE_URL, detectRetina: true, maxNativeZoom: STADIA_MAX_ZOOM, attribution: STADIA_ATTRIBUTION, zIndex: 1 }), _jsx(Polyline, { positions: positions, pathOptions: { color: routeCasingColor(), weight: 7, opacity: 0.9 } }), segments?.length ? (segments.map((segment, i) => (_jsx(Polyline
                            // Segments are rebuilt wholesale per activity; order is stable.
                            // biome-ignore lint/suspicious/noArrayIndexKey: see above
                            , { positions: segment.positions.map((p) => [p.lat, p.lng]), pathOptions: { color: segment.color, weight: 3.5, opacity: 0.95 } }, i)))) : (_jsx(Polyline, { positions: positions, pathOptions: { color: routeColor(), weight: 3.5, opacity: 0.95 } })), marker && (_jsx(CircleMarker, { center: [marker.lat, marker.lng], radius: 6, pathOptions: {
                                    color: "#fff",
                                    weight: 2,
                                    fillColor: routeColor(),
                                    fillOpacity: 1,
                                } }))] })) }) })] }));
}
function mergeStreams(hr, elevation) {
    const points = new Map();
    for (const sample of hr)
        points.set(sample.t, { t: sample.t, hr: sample.v });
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
};
function StreamChart({ hr, elevation, onHover, contentClassName, }) {
    const rows = useMemo(() => mergeStreams(hr, elevation), [hr, elevation]);
    const hasHr = hr.length > 0;
    const hasElevation = elevation.length > 0;
    return (_jsxs(Card, { className: "gap-3 py-4", children: [_jsx(CardHeader, { className: "px-4", children: _jsx(CardTitle, { className: "text-sm", children: hasElevation ? "Heart rate & elevation" : "Heart rate" }) }), _jsx(CardContent, { className: cn("h-[296px] px-4 pb-1", contentClassName), children: _jsx(ChartContainer, { config: streamConfig, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 5, right: 2, left: 0 }, onMouseMove: (state) => {
                            const label = state?.activeLabel;
                            onHover?.(label == null ? null : Number(label));
                        }, onMouseLeave: () => onHover?.(null), children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: "activity-elevation", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: ELEVATION, stopOpacity: 0.35 }), _jsx("stop", { offset: "100%", stopColor: ELEVATION, stopOpacity: 0.03 })] }), _jsxs("linearGradient", { id: "activity-hr", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: HR, stopOpacity: 0.3 }), _jsx("stop", { offset: "100%", stopColor: HR, stopOpacity: 0.03 })] })] }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), _jsx(XAxis, { dataKey: "t", tickFormatter: elapsed, tickLine: false, axisLine: false, minTickGap: 35 }), _jsx(YAxis, { yAxisId: "hr", width: 34, tickLine: false, axisLine: false, hide: !hasHr }), _jsx(YAxis, { yAxisId: "elevation", orientation: "right", width: 38, tickLine: false, axisLine: false, hide: !hasElevation }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { hideLabel: true, formatter: (value, name) => {
                                        if (value == null || Number.isNaN(Number(value)))
                                            return null;
                                        const isHr = name === "hr" || name === "Heart rate";
                                        return (_jsxs("div", { className: "flex w-full items-center justify-between gap-4", children: [_jsx("span", { className: "text-muted-foreground", children: isHr ? "Heart rate" : "Elevation" }), _jsxs("span", { className: "text-foreground font-mono font-medium tabular-nums", children: [Math.round(Number(value)), " ", isHr ? "bpm" : "m"] })] }));
                                    } }) }), hasElevation && (_jsx(Area, { yAxisId: "elevation", type: "monotone", dataKey: "elevation", stroke: ELEVATION, fill: "url(#activity-elevation)", dot: false, connectNulls: true })), hasHr &&
                                (hasElevation ? (_jsx(Line, { yAxisId: "hr", type: "monotone", dataKey: "hr", stroke: HR, strokeWidth: 2, dot: false, connectNulls: true })) : (_jsx(Area, { yAxisId: "hr", type: "monotone", dataKey: "hr", stroke: HR, fill: "url(#activity-hr)", strokeWidth: 2, dot: false, connectNulls: true })))] }) }) })] }));
}
function fmtGrade(grade) {
    const rounded = Math.round(grade);
    return `${rounded > 0 ? "+" : ""}${rounded}%`;
}
// Heart rate and elevation against distance (km), from full-resolution samples.
// The grade toggle colours the elevation profile (and, via the parent, the map)
// by steepness; heart rate then steps back to a neutral line so it does not
// read as one more grade band.
function SampleChart({ points, hasHr, hasElevation, showGrade, onShowGradeChange, onHover, contentClassName, }) {
    const stops = useMemo(() => (showGrade && hasElevation ? profileStops(points) : []), [points, showGrade, hasElevation]);
    const graded = stops.length > 0;
    const hrColor = graded ? "var(--muted-foreground)" : HR;
    return (_jsxs(Card, { className: "gap-3 py-4", children: [_jsxs(CardHeader, { className: "flex flex-row flex-wrap items-center justify-between gap-2 px-4", children: [_jsx(CardTitle, { className: "text-sm", children: hasElevation ? "Heart rate & elevation" : "Heart rate" }), hasElevation && (_jsxs("div", { className: "flex flex-wrap items-center justify-end gap-3", children: [graded && _jsx(GradeLegend, {}), _jsx(Button, { variant: "ghost", size: "icon", className: "size-7", "aria-label": "Colour by grade", title: "Colour by grade", "aria-pressed": showGrade, onClick: () => onShowGradeChange(!showGrade), children: _jsx(Mountain, { className: cn("size-4", showGrade ? "text-foreground" : "text-muted-foreground") }) })] }))] }), _jsx(CardContent, { className: cn("h-[296px] px-4 pb-1", contentClassName), children: _jsx(ChartContainer, { config: streamConfig, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: points, margin: { top: 5, right: 2, left: 0 }, onMouseMove: (state) => onHover?.(typeof state?.activeTooltipIndex === "number"
                            ? state.activeTooltipIndex
                            : null), onMouseLeave: () => onHover?.(null), children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: "activity-elevation", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: ELEVATION, stopOpacity: 0.35 }), _jsx("stop", { offset: "100%", stopColor: ELEVATION, stopOpacity: 0.03 })] }), _jsxs("linearGradient", { id: "activity-hr", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: HR, stopOpacity: 0.3 }), _jsx("stop", { offset: "100%", stopColor: HR, stopOpacity: 0.03 })] }), graded && (_jsxs(_Fragment, { children: [_jsx("linearGradient", { id: "activity-grade-stroke", x1: "0", y1: "0", x2: "1", y2: "0", children: stops.map((stop, i) => (
                                                // biome-ignore lint/suspicious/noArrayIndexKey: stops are positional
                                                _jsx("stop", { offset: stop.offset, stopColor: stop.color }, i))) }), _jsx("linearGradient", { id: "activity-grade-fill", x1: "0", y1: "0", x2: "1", y2: "0", children: stops.map((stop, i) => (_jsx("stop", { offset: stop.offset, stopColor: stop.color, stopOpacity: 0.35 }, i))) })] }))] }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), _jsx(XAxis, { dataKey: "d", type: "number", domain: [0, "dataMax"], tickFormatter: (d) => `${Number(d).toFixed(1)}`, tickLine: false, axisLine: false, minTickGap: 35, unit: " km" }), _jsx(YAxis, { yAxisId: "hr", width: 34, tickLine: false, axisLine: false, hide: !hasHr }), _jsx(YAxis, { yAxisId: "elevation", orientation: "right", width: 38, tickLine: false, axisLine: false, hide: !hasElevation }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { labelFormatter: (_, payload) => {
                                        const point = payload?.[0]?.payload;
                                        const d = point?.d;
                                        const t = point?.t;
                                        const parts = [];
                                        if (d != null)
                                            parts.push(`${Number(d).toFixed(2)} km`);
                                        // fmtDuration renders a falsy 0 as an em dash, but the
                                        // first sample is legitimately at 0s.
                                        if (t != null)
                                            parts.push(Number(t) === 0 ? "0s" : fmtDuration(Number(t)));
                                        if (graded && point?.grade != null)
                                            parts.push(fmtGrade(Number(point.grade)));
                                        return parts.join(" · ");
                                    }, formatter: (value, name, item) => {
                                        if (value == null || Number.isNaN(Number(value)))
                                            return null;
                                        const isHr = name === "hr" || name === "Heart rate";
                                        const row = (label, text) => (_jsxs("div", { className: "flex w-full items-center justify-between gap-4", children: [_jsx("span", { className: "text-muted-foreground", children: label }), _jsx("span", { className: "text-foreground font-mono font-medium tabular-nums", children: text })] }, label));
                                        if (isHr)
                                            return row("Heart rate", `${Math.round(Number(value))} bpm`);
                                        // Elevation also carries the climbing done up to this point.
                                        const point = item?.payload;
                                        return (_jsxs("div", { className: "flex w-full flex-col gap-1", children: [row("Elevation", `${Math.round(Number(value))} m`), point &&
                                                    row("Climbed", `+${Math.round(point.ascent)} / −${Math.round(point.descent)} m`)] }));
                                    } }) }), hasElevation && (_jsx(Area, { yAxisId: "elevation", type: "monotone", dataKey: "elevation", stroke: graded ? "url(#activity-grade-stroke)" : ELEVATION, strokeWidth: graded ? 2.5 : 1, fill: graded ? "url(#activity-grade-fill)" : "url(#activity-elevation)", dot: false, connectNulls: true })), hasHr &&
                                (hasElevation ? (_jsx(Line, { yAxisId: "hr", type: "monotone", dataKey: "hr", stroke: hrColor, strokeWidth: graded ? 1.5 : 2, dot: false, connectNulls: true })) : (_jsx(Area, { yAxisId: "hr", type: "monotone", dataKey: "hr", stroke: HR, fill: "url(#activity-hr)", strokeWidth: 2, dot: false, connectNulls: true })))] }) }) })] }));
}
// The page's cards, empty, at their final sizes: shown while the activity loads
// so the layout is already in place when the data fills it.
function ActivityShell() {
    return (_jsxs("div", { className: "space-y-4 p-4", "aria-busy": "true", "aria-label": "Loading activity", children: [_jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-stretch", children: [_jsx(Card, { className: "flex-1 lg:min-h-[10rem]" }), _jsx(Card, { className: "aspect-square w-full max-w-[14rem] lg:size-40 lg:max-w-none" })] }), _jsxs("div", { className: "grid items-stretch gap-4 lg:grid-cols-2", children: [_jsx(Card, { className: "min-h-[392px]" }), _jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [_jsx(Card, { className: "h-[352px]" }), _jsx(Card, { className: "h-40" })] })] })] }));
}
function EditableName({ activity, onSave, }) {
    const [name, setName] = useState(activity.name ?? "");
    const dirty = useRef(false);
    useEffect(() => {
        if (!dirty.current)
            setName(activity.name ?? "");
    }, [activity.name]);
    const isDirty = name !== (activity.name ?? "");
    const confirm = async () => {
        if (!isDirty)
            return;
        const saved = await onSave({ name: name.trim() ? name : null });
        if (saved)
            dirty.current = false;
    };
    return (_jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [_jsx(Input, { "aria-label": "Activity name", className: "border-muted-foreground/40 hover:border-muted-foreground/70 focus-visible:border-primary field-sizing-content h-auto w-auto max-w-full min-w-[10ch] rounded-none border-0 border-b border-dashed px-0 text-xl font-semibold shadow-none focus-visible:ring-0 md:text-xl", value: name, placeholder: "Activity name", title: "Click to edit name", onChange: (event) => {
                    dirty.current = true;
                    setName(event.target.value);
                }, onKeyDown: (event) => {
                    if (event.key === "Enter")
                        void confirm();
                } }), isDirty && (_jsxs(Button, { type: "button", size: "sm", "aria-label": "Confirm name", onClick: () => void confirm(), className: "shrink-0", children: [_jsx(Check, { className: "size-4" }), "Save"] }))] }));
}
export function ActivityDetail() {
    const { id } = useParams();
    const { data: activity, isPending, isError } = useActivity(id);
    const foodOptions = useFoodOptionsQuery().data?.food_options.flatMap((option) => option.value == null ? [] : [option.value]) ?? [];
    const save = useAnnotationSave(id ?? "");
    const racesByDay = useRacesByDay();
    const [hoverT, setHoverT] = useState(null);
    const [hoverIdx, setHoverIdx] = useState(null);
    // Grade colouring is opt-in, switched from the elevation chart.
    const [showGrade, setShowGrade] = useState(false);
    // Shared by the inline map and the expanded view, so 2D/3D carries over.
    const [mapMode, setMapMode] = useState("2d");
    const [expanded, setExpanded] = useState(false);
    const { data: samplesData } = useActivitySamples(id);
    const sample = useMemo(() => buildSamplePoints(samplesData?.activity_samples ?? []), [samplesData]);
    const segments = useMemo(() => showGrade && sample.hasElevation
        ? routeSegments(sample.points, gradeRuns(sample.points))
        : [], [sample, showGrade]);
    if (isPending)
        return _jsx(ActivityShell, {});
    if (isError || !activity)
        return (_jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-4", children: [_jsx("p", { className: "text-muted-foreground text-sm", children: "Activity not found." }), _jsx(Button, { variant: "outline", asChild: true, children: _jsx(Link, { to: "/activities", children: "Back to activities" }) })] }));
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
    let hoverMarker = null;
    if (useSamples) {
        const point = hoverIdx == null ? null : sample.points[hoverIdx];
        hoverMarker =
            point?.lat != null && point.lng != null
                ? { lat: point.lat, lng: point.lng }
                : null;
    }
    else {
        // Stream points carry no timestamps, so approximate the hovered fix by
        // mapping the hovered elapsed time onto the thinned track by fraction.
        const maxT = Math.max(streamHr.at(-1)?.t ?? 0, streamElevation.at(-1)?.t ?? 0);
        hoverMarker =
            hoverT != null && track.length > 0 && maxT > 0
                ? (track[Math.min(track.length - 1, Math.max(0, Math.round((hoverT / maxT) * (track.length - 1))))] ?? null)
                : null;
    }
    // The map and chart render inline and again, larger, in the expanded view.
    const routeMap = (isExpanded) => (_jsx(RouteMap, { track: track, segments: useSamples ? segments : undefined, marker: hoverMarker, mode: mapMode, onModeChange: setMapMode, expanded: isExpanded, onExpandedChange: setExpanded }));
    const chart = (contentClassName) => hasChart &&
        (useSamples ? (_jsx(SampleChart, { points: sample.points, showGrade: showGrade, onShowGradeChange: setShowGrade, hasHr: sample.hasHr, hasElevation: sample.hasElevation, onHover: setHoverIdx, contentClassName: contentClassName })) : (_jsx(StreamChart, { hr: streamHr, elevation: streamElevation, onHover: setHoverT, contentClassName: contentClassName })));
    return (_jsxs("div", { className: "space-y-4 p-4", children: [hasMap && (_jsx(Dialog, { open: expanded, onOpenChange: setExpanded, children: _jsxs(DialogContent, { showCloseButton: false, className: "flex h-[calc(100svh-4rem)] w-[calc(100vw-4rem)] max-w-none flex-col gap-4 border-0 bg-transparent p-0 shadow-none sm:max-w-none", children: [_jsx(DialogHeader, { className: "sr-only", children: _jsx(DialogTitle, { children: "Route and profile" }) }), _jsx("div", { className: "min-h-0 flex-1", children: routeMap(true) }), chart("h-[28svh]")] }) })), _jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-stretch", children: [_jsx("div", { className: "flex-1 lg:min-h-[10rem]", children: _jsx(ActivitySummary, { activity: activity, racesByDay: racesByDay, name: _jsx(EditableName, { activity: activity, onSave: save }, String(activity.id)) }) }), activity.start_time && (_jsx(DaySleepPanel, { date: dayKey(new Date(activity.start_time)), className: "w-full max-w-[14rem] lg:size-40 lg:max-w-none" }))] }), _jsxs("div", { className: cn("grid gap-4", hasMap || hasChart ? "lg:grid-cols-2" : "lg:w-1/2", hasMap ? "items-stretch" : "items-start"), children: [hasMap && routeMap(false), _jsxs("div", { className: hasMap ? "flex min-w-0 flex-col gap-4" : "contents", children: [chart(), _jsxs(Card, { className: "gap-4 py-4", children: [_jsx(CardHeader, { className: "px-6", children: _jsx(CardTitle, { className: "text-sm", children: "Notes & annotations" }) }), _jsx(CardContent, { className: "px-6", children: (() => {
                                            const shoeSport = category === "running" ||
                                                category === "hiking" ||
                                                category === "skiing" ||
                                                category === "climbing";
                                            const needsShoe = shoeRequired(category, activity.start_time?.slice(0, 10) ?? "");
                                            const shoe = shoeSport ? (_jsx(ShoeField, { activity: activity, sport: category, onSave: save, required: needsShoe })) : null;
                                            if (category === "running") {
                                                return (_jsxs("div", { className: "space-y-3", children: [_jsx(RunningAnnotation, { activity: activity, foodOptions: foodOptions, onSave: save }), shoe] }));
                                            }
                                            if (category === "climbing") {
                                                return (_jsxs("div", { className: "space-y-3", children: [_jsx(ClimbingAnnotation, { activity: activity, onSave: save }), shoe] }));
                                            }
                                            if (category === "strength") {
                                                return _jsx(StrengthAnnotation, { activity: activity, onSave: save });
                                            }
                                            if (shoe)
                                                return shoe;
                                            return (_jsx("p", { className: "text-muted-foreground text-sm", children: "No annotations for this activity type yet." }));
                                        })() })] })] })] })] }));
}
