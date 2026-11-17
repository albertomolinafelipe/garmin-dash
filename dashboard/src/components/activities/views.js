import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categoryColor, categoryIcon, categoryOf, needsAnnotation, typeLabel, } from "@/lib/activity-types";
import { fmtDay, fmtDistance, fmtDuration } from "@/lib/format";
import { num, raceForStartTime, useActivity, useActivitySamples, } from "@/lib/queries";
import { buildSamplePoints } from "@/lib/samples";
import { raceIcon as RaceIcon } from "@/lib/plans";
const RoutePreviewMap = lazy(() => import("@/components/calendar/route-preview-map").then((m) => ({
    default: m.RoutePreviewMap,
})));
export const CARDS_PER_PAGE = 12;
function useOpenActivity() {
    const navigate = useNavigate();
    return (id) => navigate(`/activities/${String(id)}`);
}
function vert(activity) {
    const value = num(activity.elevation_gain_m);
    return value ? `${Math.round(value)} m` : "—";
}
function Flags({ activity, racesByDay, }) {
    return (_jsxs(_Fragment, { children: [raceForStartTime(racesByDay, activity.start_time) ? (_jsx(RaceIcon, { className: "text-race size-4 shrink-0", "aria-label": "Race" })) : null, needsAnnotation(activity) ? (_jsx(Badge, { variant: "outline", className: "shrink-0 text-[10px]", children: "Needs annotation" })) : null] }));
}
export function ActivityTable({ activities, racesByDay }) {
    const open = useOpenActivity();
    return (_jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { className: "bg-card sticky top-0 z-10 border-b", children: _jsxs("tr", { className: "text-muted-foreground text-left", children: [_jsx("th", { className: "w-3 py-3", "aria-label": "Category" }), _jsx("th", { className: "px-4 py-3 font-medium", children: "Date" }), _jsx("th", { className: "px-4 py-3 font-medium", children: "Name" }), _jsx("th", { className: "hidden px-4 py-3 font-medium md:table-cell", children: "Type" }), _jsx("th", { className: "hidden px-4 py-3 text-right font-medium md:table-cell", children: "Distance" }), _jsx("th", { className: "hidden px-4 py-3 text-right font-medium md:table-cell", children: "Duration" }), _jsx("th", { className: "hidden px-4 py-3 text-right font-medium md:table-cell", children: "Elevation" })] }) }), _jsx("tbody", { className: "divide-y", children: activities.map((activity) => {
                    const category = categoryOf(activity.activity_type, activity.subtype);
                    return (_jsxs("tr", { className: "hover:bg-muted/50 cursor-pointer transition-colors", tabIndex: 0, onClick: () => open(activity.id), onKeyDown: (event) => {
                            if (event.key === "Enter" || event.key === " ")
                                open(activity.id);
                        }, children: [_jsx("td", { className: "py-3", children: _jsx("div", { className: "mx-auto h-6 w-1 rounded-full", style: { backgroundColor: categoryColor[category] } }) }), _jsx("td", { className: "text-muted-foreground px-4 py-3 whitespace-nowrap", children: fmtDay(activity.start_time) }), _jsx("td", { className: "max-w-[60vw] px-4 py-3 font-medium md:max-w-72", children: _jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [_jsx("span", { className: "truncate", children: activity.name ?? "—" }), _jsx(Flags, { activity: activity, racesByDay: racesByDay })] }) }), _jsx("td", { className: "hidden px-4 py-3 md:table-cell", children: typeLabel(activity.activity_type, activity.subtype) }), _jsx("td", { className: "hidden px-4 py-3 text-right tabular-nums whitespace-nowrap md:table-cell", children: fmtDistance(num(activity.distance_m)) }), _jsx("td", { className: "hidden px-4 py-3 text-right tabular-nums whitespace-nowrap md:table-cell", children: fmtDuration(num(activity.duration_s)) }), _jsx("td", { className: "hidden px-4 py-3 text-right tabular-nums whitespace-nowrap md:table-cell", children: vert(activity) })] }, String(activity.id)));
                }) })] }));
}
// Route thumbnails are real Leaflet maps, so this view is paged: a full history
// of cards would mount hundreds of them at once.
export function ActivityCards({ activities, racesByDay, page, onPageChange, }) {
    const open = useOpenActivity();
    const pages = Math.max(1, Math.ceil(activities.length / CARDS_PER_PAGE));
    const current = Math.min(page, pages - 1);
    const slice = activities.slice(current * CARDS_PER_PAGE, current * CARDS_PER_PAGE + CARDS_PER_PAGE);
    return (_jsxs("div", { className: "flex flex-col gap-4 p-4", children: [_jsx("div", { className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3", children: slice.map((activity) => {
                    const category = categoryOf(activity.activity_type, activity.subtype);
                    const Icon = categoryIcon[category];
                    return (_jsxs("button", { type: "button", onClick: () => open(activity.id), className: "bg-card hover:border-primary/40 flex flex-col overflow-hidden rounded-xl border text-left transition-colors", children: [activity.start_lat == null ? (_jsx("div", { className: "h-32", style: { backgroundColor: `${categoryColor[category]}18` } })) : (_jsx(Suspense, { fallback: _jsx("div", { className: "bg-muted h-32" }), children: _jsx(CardMap, { id: String(activity.id) }) })), _jsxs("div", { className: "flex flex-col gap-1 p-3", children: [_jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [_jsx(Icon, { size: 16, className: "shrink-0", style: { color: categoryColor[category] } }), _jsx("span", { className: "truncate text-sm font-medium", children: activity.name ?? "—" }), _jsx(Flags, { activity: activity, racesByDay: racesByDay })] }), _jsx("span", { className: "text-muted-foreground truncate text-xs", children: fmtDay(activity.start_time) }), _jsxs("div", { className: "text-muted-foreground mt-1 flex gap-3 text-xs tabular-nums", children: [_jsx("span", { children: fmtDistance(num(activity.distance_m)) }), _jsx("span", { children: fmtDuration(num(activity.duration_s)) }), _jsx("span", { children: vert(activity) })] })] })] }, String(activity.id)));
                }) }), _jsxs("div", { className: "flex items-center justify-center gap-3 text-sm", children: [_jsx(Button, { variant: "outline", size: "sm", disabled: current === 0, onClick: () => onPageChange(current - 1), children: "Previous" }), _jsxs("span", { className: "text-muted-foreground tabular-nums", children: [current + 1, " / ", pages] }), _jsx(Button, { variant: "outline", size: "sm", disabled: current >= pages - 1, onClick: () => onPageChange(current + 1), children: "Next" })] })] }));
}
// Split out so a card's track queries only run when it mounts. Older activities
// carry a stream payload; newer ones only have full-resolution samples, so fall
// back to those rather than showing an empty thumbnail.
function CardMap({ id }) {
    const { data } = useActivity(id);
    const streamTrack = data?.activity_streams[0]?.payload?.track ?? [];
    const { data: samplesData } = useActivitySamples(data && streamTrack.length < 2 ? id : undefined);
    const track = streamTrack.length > 1
        ? streamTrack
        : buildSamplePoints(samplesData?.activity_samples ?? []).track;
    if (track.length < 2)
        return _jsx("div", { className: "bg-muted h-32" });
    return _jsx(RoutePreviewMap, { track: track, className: "h-32" });
}
