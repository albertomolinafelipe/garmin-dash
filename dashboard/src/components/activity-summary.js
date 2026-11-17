import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Clock3, Flame, Gauge, Heart, Mountain, Route } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { categoryColor, categoryIcon, categoryOf, effectiveSubtype, iconifyIcon, needsAnnotation, } from "@/lib/activity-types";
import { fmtDate, fmtDistance } from "@/lib/format";
import { gapRatio } from "@/lib/gap";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { num, raceForStartTime } from "@/lib/queries";
import { cn } from "@/lib/utils";
// A glyph per subtype, so a trail run and a treadmill run read differently at
// a glance. Climbing's are placeholders until that category gets its own pass.
const SUBTYPE_ICON = {
    road: iconifyIcon("tabler:road"),
    treadmill: iconifyIcon("tabler:treadmill"),
    trail: iconifyIcon("tabler:trees"),
    mountain: iconifyIcon("tabler:mountain"),
    boulder: iconifyIcon("game-icons:stone-pile"),
    route: iconifyIcon("game-icons:mountain-climbing"),
};
function clock(seconds) {
    const total = Math.round(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${h ? `${h}:` : ""}${h ? String(m).padStart(2, "0") : m}:${String(s).padStart(2, "0")}`;
}
function pace(speed) {
    const seconds = Math.round(1000 / speed);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
function summary(activity, racesByDay) {
    const category = categoryOf(activity.activity_type, activity.subtype);
    const subtype = effectiveSubtype(activity.activity_type, activity.subtype);
    const speed = num(activity.avg_speed_mps);
    const ratio = gapRatio(activity);
    const main = [
        num(activity.distance_m) && {
            label: "Distance",
            icon: Route,
            value: fmtDistance(num(activity.distance_m)).replace(" km", ""),
            unit: fmtDistance(num(activity.distance_m)).endsWith("km") ? "km" : undefined,
        },
        num(activity.duration_s) && {
            label: "Time",
            icon: Clock3,
            value: clock(num(activity.duration_s)),
        },
        speed && {
            label: "Pace",
            icon: Gauge,
            value: pace(speed),
            unit: "/km",
            sub: ratio != null ? `GAP ${pace(speed * ratio)}` : null,
        },
    ].filter(Boolean);
    const extra = [
        activity.avg_hr && {
            label: "Heart rate",
            icon: Heart,
            value: String(activity.avg_hr),
            unit: "bpm",
            sub: activity.max_hr ? `${activity.max_hr} max` : null,
        },
        num(activity.elevation_gain_m) && {
            label: "Climb",
            icon: Mountain,
            value: String(Math.round(num(activity.elevation_gain_m))),
            unit: "m",
        },
        activity.calories && {
            label: "Energy",
            icon: Flame,
            value: String(activity.calories),
            unit: "kcal",
        },
    ].filter(Boolean);
    return {
        category,
        subtype,
        color: categoryColor[category],
        Icon: categoryIcon[category],
        SubIcon: (subtype && SUBTYPE_ICON[subtype]) || categoryIcon[category],
        race: raceForStartTime(racesByDay, activity.start_time),
        needs: needsAnnotation(activity),
        main,
        extra,
    };
}
function Badges({ s }) {
    return (_jsxs(_Fragment, { children: [s.race && (_jsxs(Badge, { variant: "outline", className: "text-race border-race gap-1 text-sm", children: [_jsx(RaceIcon, { className: "size-4" }), s.race.name] })), s.needs && (_jsx(Badge, { variant: "secondary", className: "text-sm", children: "needs annotation" }))] }));
}
// Subtype as a tinted pill with its own glyph.
function SubtypePill({ s }) {
    if (!s.subtype)
        return null;
    return (_jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium capitalize", style: { backgroundColor: `${s.color}22`, color: s.color }, children: [_jsx(s.SubIcon, { size: 16 }), s.subtype] }));
}
function Meta({ s, date }) {
    return (_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx("span", { className: "text-muted-foreground text-base", children: date }), _jsx(SubtypePill, { s: s }), _jsx(Badges, { s: s })] }));
}
function StatValue({ stat, size }) {
    const text = { xl: "text-4xl", lg: "text-3xl", md: "text-xl" }[size];
    return (_jsxs("span", { className: "flex items-baseline gap-1", children: [_jsx("span", { className: cn(text, "leading-none font-semibold tabular-nums"), children: stat.value }), stat.unit && _jsx("span", { className: "text-muted-foreground text-sm", children: stat.unit })] }));
}
// Every number at one size, each with a coloured icon: nothing is ranked
// above anything else.
function SummaryLayout({ s, name, date }) {
    const stats = [...s.main, ...s.extra];
    return (_jsxs(Card, { className: "h-full flex-row items-center gap-0 py-0", children: [_jsxs("div", { className: "flex w-2/5 min-w-0 items-start gap-4 px-6 py-6", children: [_jsx(s.SubIcon, { size: 36, className: "mt-1 shrink-0", style: { color: s.color } }), _jsxs("div", { className: "min-w-0 flex-1 space-y-2", children: [name, _jsx(Meta, { s: s, date: date })] })] }), _jsx("div", { className: "grid w-3/5 grid-cols-3 content-center gap-x-6 gap-y-4 self-stretch border-l px-6 py-6", children: stats.map((stat) => (_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(stat.icon, { className: "size-5 shrink-0", style: { color: s.color } }), _jsxs("div", { className: "min-w-0 space-y-1", children: [_jsx("div", { className: "text-muted-foreground text-sm", children: stat.label }), _jsxs("div", { className: "flex flex-wrap items-baseline gap-x-2", children: [_jsx(StatValue, { stat: stat, size: "md" }), stat.sub && (_jsx("span", { className: "text-muted-foreground text-sm whitespace-nowrap tabular-nums", children: stat.sub }))] })] })] }, stat.label))) })] }));
}
export function ActivitySummary({ activity, racesByDay, name, }) {
    return (_jsx(SummaryLayout, { s: summary(activity, racesByDay), name: name, date: fmtDate(activity.start_time) }));
}
