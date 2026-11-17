import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useState, } from "react";
import { ClipboardList } from "lucide-react";
import { Area, Bar, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis, } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart";
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { DayPlanDndProvider } from "@/components/calendar/dnd";
import { addDays, startOfWeek, } from "@/components/calendar/model";
import { indexActivitiesByDay, useCalendarData, } from "@/components/calendar/use-calendar-data";
import { WeekStrip } from "@/components/calendar/week-strip";
import { MonthMini } from "@/components/month-mini";
import { PanelNav } from "@/components/panel-nav";
import { ReadinessSection } from "@/components/readiness-section";
import { WeeklyHrZones } from "@/components/weekly-hr-zones";
import { categoryColor, categoryOf, iconifyIcon } from "@/lib/activity-types";
import { SLEEP_STAGE_COLORS } from "@/lib/sleep";
import { dayKey, fmtDuration } from "@/lib/format";
import { num, useActivities, useHrv, useReadiness, useSleep, } from "@/lib/queries";
import { useWeekObjectivesQuery } from "@/graphql/hooks";
import { METRIC_META, toIsoWeek } from "@/lib/plans";
import { cn } from "@/lib/utils";
const ExpandIcon = iconifyIcon("mdi:arrow-expand");
const CollapseIcon = iconifyIcon("mdi:arrow-collapse");
const WINDOW_DAYS = 7; // trailing window each daily point aggregates
const SPAN_DAYS = 30; // how many days a collapsed panel plots
const EXPANDED_SPAN_DAYS = 90; // how many days an expanded panel plots
const HISTORY_DAYS = 400; // rows fetched per daily domain so the window can scrub back
const STEP_DAYS = 1; // one back/forward click moves the window this far
function computeWindow(offsetDays, spanDays) {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    end.setDate(end.getDate() - offsetDays);
    const start = new Date(end);
    start.setDate(end.getDate() - (spanDays - 1));
    return { end, startKey: dayKey(start), endKey: dayKey(end) };
}
const defaultWindow = computeWindow(0, SPAN_DAYS);
const WindowNavContext = createContext({
    ...defaultWindow,
    offsetDays: 0,
    canForward: false,
    back: () => { },
    forward: () => { },
    latest: () => { },
});
function useWindowNav() {
    return useContext(WindowNavContext);
}
function WindowNavProvider({ children }) {
    const [offsetDays, setOffsetDays] = useState(0);
    const value = useMemo(() => ({
        ...computeWindow(offsetDays, SPAN_DAYS),
        offsetDays,
        canForward: offsetDays > 0,
        back: () => setOffsetDays((o) => o + STEP_DAYS),
        forward: () => setOffsetDays((o) => Math.max(0, o - STEP_DAYS)),
        latest: () => setOffsetDays(0),
    }), [offsetDays]);
    return (_jsx(WindowNavContext.Provider, { value: value, children: children }));
}
function usePanelWindow() {
    const win = useWindowNav();
    const [expanded, setExpanded] = useState(false);
    const spanDays = expanded ? EXPANDED_SPAN_DAYS : SPAN_DAYS;
    return useMemo(() => ({
        ...win,
        ...computeWindow(win.offsetDays, spanDays),
        spanDays,
        expanded,
        setExpanded,
    }), [win, spanDays, expanded]);
}
// Keep the tick count stable as the span widens.
function tickInterval(spanDays, ticks) {
    return Math.ceil(spanDays / ticks) - 1;
}
function WindowNav() {
    const { back, forward, latest, canForward } = useWindowNav();
    return (_jsx(PanelNav, { unit: "day", canForward: canForward, back: back, forward: forward, latest: latest }));
}
// Faint dotted separators on every Sunday, so week boundaries are readable in
// any daily chart. Returns an array because recharts only recognises its own
// element types as chart children, not wrapper components.
function weekLines(end, spanDays, yAxisId) {
    const lines = [];
    for (let i = spanDays - 1; i >= 0; i--) {
        const day = new Date(end);
        day.setDate(end.getDate() - i);
        if (day.getDay() !== 0)
            continue;
        const x = dayKey(day).slice(5);
        lines.push(_jsx(ReferenceLine, { yAxisId: yAxisId, x: x, stroke: "currentColor", strokeOpacity: 0.15, strokeDasharray: "2 4" }, x));
    }
    return lines;
}
function inWindow(dateKey, w) {
    return dateKey >= w.startKey && dateKey <= w.endKey;
}
// Animate the chart's initial draw once data first arrives, then stay static so
// scrubbing the window back/forth doesn't re-animate every panel.
function useInitialAnimation(ready) {
    const [done, setDone] = useState(false);
    useEffect(() => {
        if (!ready || done)
            return;
        const t = setTimeout(() => setDone(true), 1600);
        return () => clearTimeout(t);
    }, [ready, done]);
    return ready && !done;
}
const READINESS_COLORS = {
    score: "#76946A",
    acuteLoad: "#C34043",
    recovery: "#7AA89F",
    stress: "#D27E99",
};
const HRV_COLORS = {
    lastNight: "#7E9CD8",
    weekly: "#DCA561",
    baseline: "#957FB8",
};
const SLEEP_COLORS = {
    ...SLEEP_STAGE_COLORS,
    score: "#DCA561",
};
// Rolling `windowDays` sum of `contribution` for each of the last `spanDays`
// days. windowDays === 1 gives a plain day-for-day series.
function rolling(activities, contribution, windowDays, end, spanDays) {
    const perDay = new Map();
    for (const a of activities) {
        if (!a.start_time)
            continue;
        const v = contribution(a);
        if (v == null)
            continue;
        const key = a.start_time.slice(0, 10);
        perDay.set(key, (perDay.get(key) ?? 0) + v);
    }
    const out = [];
    for (let i = spanDays - 1; i >= 0; i--) {
        const day = new Date(end);
        day.setDate(end.getDate() - i);
        let sum = 0;
        for (let w = 0; w < windowDays; w++) {
            const d = new Date(day);
            d.setDate(day.getDate() - w);
            sum += perDay.get(dayKey(d)) ?? 0;
        }
        out.push(+sum.toFixed(1));
    }
    return out;
}
function dayLabels(end, spanDays) {
    const labels = [];
    for (let i = spanDays - 1; i >= 0; i--) {
        const day = new Date(end);
        day.setDate(end.getDate() - i);
        labels.push(dayKey(day).slice(5));
    }
    return labels;
}
function Panel({ title, action, showNav = true, className, expanded, onExpandedChange, children, }) {
    const header = (open) => (_jsxs(CardHeader, { className: "px-4", children: [_jsx(CardTitle, { className: "text-sm font-medium", children: title }), _jsx(CardAction, { children: _jsxs("div", { className: "flex items-center gap-3", children: [action, showNav && _jsx(WindowNav, {}), _jsx(Button, { variant: "ghost", size: "icon", className: "text-muted-foreground size-6", "aria-label": `${open ? "Collapse" : "Expand"} ${title}`, onClick: () => onExpandedChange(!open), children: open ? _jsx(CollapseIcon, { size: 16 }) : _jsx(ExpandIcon, { size: 16 }) })] }) })] }));
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { className: cn("min-h-0 gap-2 py-3", className), children: [header(false), _jsx(CardContent, { className: "min-h-0 flex-1 px-4 pb-1", children: children })] }), expanded ? (_jsxs(ExpandedPanel, { title: title, onClose: () => onExpandedChange(false), children: [header(true), _jsx(CardContent, { className: "min-h-0 flex-1 px-4 pb-1", children: children })] })) : null] }));
}
// Full-screen view of a single panel. h/l and the arrow keys scrub the shared
// window while it is open; Escape or the close button dismisses it.
function ExpandedPanel({ title, onClose, children, }) {
    const { back, forward } = useWindowNav();
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "h" || e.key === "ArrowLeft")
                back();
            else if (e.key === "l" || e.key === "ArrowRight")
                forward();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [back, forward]);
    return (_jsx(Dialog, { open: true, onOpenChange: (open) => !open && onClose(), children: _jsxs(DialogContent, { showCloseButton: false, className: "flex h-[40svh] w-[calc(100vw-4rem)] max-w-none flex-col gap-2 p-0 py-3 sm:max-w-none", children: [_jsx(DialogHeader, { className: "sr-only", children: _jsx(DialogTitle, { children: title }) }), children] }) }));
}
function Empty({ children }) {
    return (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: children }));
}
function PanelBody({ isPending, isEmpty, emptyText, children, }) {
    if (isPending)
        return _jsx(Empty, { children: "Loading\u2026" });
    if (isEmpty)
        return _jsx(Empty, { children: emptyText });
    return _jsx(_Fragment, { children: children });
}
// A custom tooltip `formatter` replaces the entire row, so it must re-render
// the color swatch itself or the legend indicator disappears.
function TooltipItem({ color, label, value, }) {
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: "size-2.5 shrink-0 rounded-[2px]", style: { backgroundColor: color } }), _jsxs("div", { className: "flex flex-1 items-center justify-between gap-2 leading-none", children: [_jsx("span", { className: "text-muted-foreground", children: label }), _jsx("span", { className: "text-foreground font-mono font-medium tabular-nums", children: value })] })] }));
}
// Weekly plan target for a series, placed on the Sunday that closes each ISO
// week so it renders as a single dot beside that week's boundary line. Other
// days are null. Objectives for the series' sport and "all sports" both count.
function objectiveByDay(objectives, objective, end, spanDays) {
    const perWeek = new Map();
    for (const r of objectives) {
        if (r.metric !== objective.metric)
            continue;
        if (r.sport !== null && r.sport !== objective.sport)
            continue;
        perWeek.set(r.week, (perWeek.get(r.week) ?? 0) + Number(r.target));
    }
    const fromBase = METRIC_META[objective.metric].fromBase;
    const out = [];
    for (let i = spanDays - 1; i >= 0; i--) {
        const day = new Date(end);
        day.setDate(end.getDate() - i);
        const target = day.getDay() === 0 ? perWeek.get(toIsoWeek(day)) : undefined;
        out.push(target === undefined ? null : +fromBase(target).toFixed(1));
    }
    return out;
}
function LoadPanel({ title, series, variant = "area", className, }) {
    const { data, isPending } = useActivities();
    const activities = data?.activities ?? [];
    const win = usePanelWindow();
    const { end, spanDays } = win;
    const { data: objectives } = useWeekObjectivesQuery();
    const [showObjectives, setShowObjectives] = useState(false);
    const objectiveSeries = useMemo(() => series.flatMap((s) => s.objective ? [{ ...s, objective: s.objective }] : []), [series]);
    const rows = useMemo(() => {
        const labels = dayLabels(end, spanDays);
        const cols = series.map((s) => rolling(activities, s.contribution, WINDOW_DAYS, end, spanDays));
        const objectiveCols = new Map(objectiveSeries.map((s) => [
            s.key,
            objectiveByDay(objectives ?? [], s.objective, end, spanDays),
        ]));
        return labels.map((date, i) => {
            const row = { date };
            series.forEach((s, si) => {
                row[s.key] = cols[si][i];
            });
            for (const [key, col] of objectiveCols) {
                row[`${key}-objective`] = col[i];
            }
            return row;
        });
    }, [activities, series, end, spanDays, objectives, objectiveSeries]);
    const config = useMemo(() => Object.fromEntries([
        ...series.map((s) => [s.key, { label: s.label, color: s.color }]),
        ...objectiveSeries.map((s) => [
            `${s.key}-objective`,
            { label: `${s.label} objective`, color: s.color },
        ]),
    ]), [series, objectiveSeries]);
    const usesRight = series.some((s) => s.axis === "right");
    const axisMax = (axis) => series.find((s) => s.axis === axis)?.axisMax;
    const hasData = rows.some((r) => series.some((s) => Number(r[s.key]) > 0));
    const animate = useInitialAnimation(hasData);
    const current = (s) => rows.length ? rows[rows.length - 1][s.key] : null;
    const badges = (_jsxs("div", { className: "flex items-center gap-1.5", children: [objectiveSeries.length > 0 ? (_jsx(Button, { variant: "ghost", size: "icon", className: "size-7", "aria-label": "Toggle objectives", "aria-pressed": showObjectives, onClick: () => setShowObjectives((shown) => !shown), children: _jsx(ClipboardList, { className: cn("size-4", showObjectives ? "text-foreground" : "text-muted-foreground") }) })) : null, series.map((s) => (_jsxs(Badge, { variant: "outline", style: { color: s.color, borderColor: s.color }, children: [current(s) ?? "—", " ", s.unit, " / ", WINDOW_DAYS, "d"] }, s.key)))] }));
    return (_jsx(Panel, { title: title, action: badges, className: className, expanded: win.expanded, onExpandedChange: win.setExpanded, children: _jsx(PanelBody, { isPending: isPending, isEmpty: !hasData, emptyText: `Nothing in the last ${spanDays} days.`, children: _jsx(ChartContainer, { config: config, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 6, right: 0, left: 0 }, children: [_jsx("defs", { children: series.map((s) => (_jsxs("linearGradient", { id: `fill-${s.key}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: s.color, stopOpacity: 0.35 }), _jsx("stop", { offset: "100%", stopColor: s.color, stopOpacity: 0.02 })] }, s.key))) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), weekLines(end, spanDays, "left"), _jsx(XAxis, { dataKey: "date", interval: tickInterval(spanDays, 6), tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { yAxisId: "left", width: 32, tickLine: false, axisLine: false, domain: [0, axisMax("left") ?? "auto"] }), usesRight && (_jsx(YAxis, { yAxisId: "right", orientation: "right", width: 38, tickLine: false, axisLine: false, domain: [0, axisMax("right") ?? "auto"] })), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, {}) }), series.map((s) => variant === "bar" ? (_jsx(Bar, { yAxisId: s.axis, dataKey: s.key, fill: `url(#fill-${s.key})`, stroke: s.color, radius: [2, 2, 0, 0], isAnimationActive: animate }, s.key)) : (_jsx(Area, { yAxisId: s.axis, type: "monotone", dataKey: s.key, stroke: s.color, strokeWidth: 2, fill: `url(#fill-${s.key})`, dot: false, activeDot: { r: 3 }, isAnimationActive: animate }, s.key))), showObjectives
                            ? objectiveSeries.map((s) => (_jsx(Line, { yAxisId: s.axis, dataKey: `${s.key}-objective`, type: "monotone", tooltipType: "none", stroke: s.color, strokeWidth: 1.5, strokeOpacity: 0.35, dot: { r: 3, stroke: s.color, strokeOpacity: 1 }, activeDot: false, connectNulls: true, isAnimationActive: animate }, `${s.key}-objective`)))
                            : null] }) }) }) }));
}
const RUNNING_SERIES = [
    {
        key: "km",
        label: "Distance",
        unit: "km",
        color: categoryColor.running,
        axis: "left",
        axisMax: 80,
        contribution: (a) => a.activity_type?.includes("running") && num(a.distance_m)
            ? num(a.distance_m) / 1000
            : null,
        objective: { metric: "distance", sport: "running" },
    },
    {
        key: "vert",
        label: "Vertical",
        unit: "m",
        color: "#D27E99",
        axis: "right",
        axisMax: 3000,
        contribution: (a) => a.activity_type?.includes("running") && num(a.elevation_gain_m)
            ? num(a.elevation_gain_m)
            : null,
        objective: { metric: "elevation", sport: "running" },
    },
];
const EFFORT_SERIES = [
    {
        key: "climbing",
        label: "Climbing",
        unit: "h",
        color: categoryColor.climbing,
        axis: "left",
        contribution: (a) => categoryOf(a.activity_type, a.subtype) === "climbing"
            ? num(a.duration_s) / 3600
            : null,
    },
    {
        key: "weights",
        label: "Weights",
        unit: "h",
        color: categoryColor.strength,
        axis: "left",
        contribution: (a) => categoryOf(a.activity_type, a.subtype) === "strength"
            ? num(a.duration_s) / 3600
            : null,
    },
];
const sleepConfig = {
    awake: { label: "Awake", color: SLEEP_COLORS.awake },
    light: { label: "Light", color: SLEEP_COLORS.light },
    rem: { label: "REM", color: SLEEP_COLORS.rem },
    deep: { label: "Deep", color: SLEEP_COLORS.deep },
    score: { label: "Score", color: SLEEP_COLORS.score },
};
// Stages stacked bottom → top as filled bands; score overlaid on its own axis.
const STAGE_ORDER = ["deep", "light", "awake", "rem"];
// Tooltip rows follow the visual stack read top → bottom (reverse of the paint
// order), with the score line last.
const SLEEP_TOOLTIP_ORDER = {
    rem: 0,
    awake: 1,
    light: 2,
    deep: 3,
    score: 4,
};
function SleepPanel() {
    const { data, isPending } = useSleep(HISTORY_DAYS);
    const win = usePanelWindow();
    const rows = useMemo(() => [...(data?.sleep ?? [])]
        .filter((n) => inWindow(n.calendar_date, win))
        .reverse()
        .map((n) => ({
        date: n.calendar_date.slice(5),
        fullDate: n.calendar_date,
        awake: +(num(n.awake_s) / 3600).toFixed(2),
        light: +(num(n.light_sleep_s) / 3600).toFixed(2),
        rem: +(num(n.rem_sleep_s) / 3600).toFixed(2),
        deep: +(num(n.deep_sleep_s) / 3600).toFixed(2),
        score: n.sleep_score == null ? null : num(n.sleep_score),
    })), [data, win]);
    const animate = useInitialAnimation(rows.length > 0);
    const legend = (_jsxs("div", { className: "text-muted-foreground flex items-center gap-3 text-xs", children: [[...STAGE_ORDER].reverse().map((k) => (_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-[2px]", style: { backgroundColor: SLEEP_COLORS[k] } }), sleepConfig[k].label] }, k))), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: SLEEP_COLORS.score } }), "Score"] })] }));
    return (_jsx(Panel, { title: "Sleep", action: legend, className: "h-[280px] md:h-full md:flex-1", expanded: win.expanded, onExpandedChange: win.setExpanded, children: _jsx(PanelBody, { isPending: isPending, isEmpty: rows.length === 0, emptyText: "No sleep synced yet.", children: _jsx(ChartContainer, { config: sleepConfig, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 6, right: 0, left: 0 }, children: [_jsx("defs", { children: STAGE_ORDER.map((k) => (_jsxs("linearGradient", { id: `fill-sleep-${k}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: SLEEP_COLORS[k], stopOpacity: 0.55 }), _jsx("stop", { offset: "100%", stopColor: SLEEP_COLORS[k], stopOpacity: 0.15 })] }, k))) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), weekLines(win.end, win.spanDays, "hours"), _jsx(XAxis, { dataKey: "date", interval: tickInterval(win.spanDays, 10), tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { yAxisId: "hours", width: 28, tickLine: false, axisLine: false, unit: "h" }), _jsx(YAxis, { yAxisId: "score", hide: true, domain: [0, 100] }), _jsx(ChartTooltip
                        // Match the visual stack (top→bottom) and legend, which run the
                        // reverse of STAGE_ORDER's bottom→top paint order.
                        , { 
                            // Match the visual stack (top→bottom) and legend, which run the
                            // reverse of STAGE_ORDER's bottom→top paint order.
                            itemSorter: (item) => SLEEP_TOOLTIP_ORDER[String(item.dataKey)] ?? 99, content: _jsx(ChartTooltipContent, { formatter: (value, name) => {
                                    const key = String(name);
                                    const cfg = sleepConfig[key];
                                    const text = key === "score" ? String(value) : fmtDuration(Number(value) * 3600);
                                    return (_jsx(TooltipItem, { color: cfg?.color, label: cfg?.label ?? key, value: text }));
                                } }) }), STAGE_ORDER.map((k) => (_jsx(Area, { yAxisId: "hours", type: "monotone", stackId: "stages", dataKey: k, stroke: SLEEP_COLORS[k], strokeWidth: 1.5, fill: `url(#fill-sleep-${k})`, dot: false, activeDot: { r: 2 }, isAnimationActive: animate }, k))), _jsx(Line, { yAxisId: "score", type: "monotone", dataKey: "score", stroke: SLEEP_COLORS.score, strokeWidth: 2, dot: { r: 2 }, connectNulls: true, isAnimationActive: animate })] }) }) }) }));
}
const hrvConfig = {
    lastNight: { label: "Last night", color: HRV_COLORS.lastNight },
    weekly: { label: "Weekly avg", color: HRV_COLORS.weekly },
    baseline: { label: "Balanced range", color: HRV_COLORS.baseline },
};
function HrvPanel() {
    const { data, isPending } = useHrv(HISTORY_DAYS);
    const win = usePanelWindow();
    const rows = useMemo(() => [...(data?.daily_hrv ?? [])]
        .filter((d) => inWindow(d.calendar_date, win))
        .reverse()
        .map((d) => ({
        date: d.calendar_date.slice(5),
        fullDate: d.calendar_date,
        lastNight: d.last_night_avg == null ? null : num(d.last_night_avg),
        weekly: d.weekly_avg == null ? null : num(d.weekly_avg),
        baseline: d.baseline_balanced_low == null || d.baseline_balanced_upper == null
            ? null
            : [num(d.baseline_balanced_low), num(d.baseline_balanced_upper)],
    })), [data, win]);
    const animate = useInitialAnimation(rows.length > 0);
    const legend = (_jsxs("div", { className: "text-muted-foreground flex items-center gap-3 text-xs", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-[2px]", style: { backgroundColor: HRV_COLORS.baseline } }), "Balanced range"] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: HRV_COLORS.lastNight } }), "Last night"] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: HRV_COLORS.weekly } }), "Weekly avg"] })] }));
    return (_jsx(Panel, { title: "HRV", action: legend, className: "h-[280px] md:h-full md:flex-1", expanded: win.expanded, onExpandedChange: win.setExpanded, children: _jsx(PanelBody, { isPending: isPending, isEmpty: rows.length === 0, emptyText: "No HRV synced yet.", children: _jsx(ChartContainer, { config: hrvConfig, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 6, right: 0, left: 0 }, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "fill-hrv-baseline", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: HRV_COLORS.baseline, stopOpacity: 0.3 }), _jsx("stop", { offset: "100%", stopColor: HRV_COLORS.baseline, stopOpacity: 0.1 })] }) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), weekLines(win.end, win.spanDays), _jsx(XAxis, { dataKey: "date", interval: tickInterval(win.spanDays, 10), tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { width: 40, tickLine: false, axisLine: false, domain: ["dataMin - 10", "dataMax + 10"] }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { formatter: (value, name) => {
                                    const cfg = hrvConfig[name];
                                    const text = Array.isArray(value)
                                        ? `${value[0]}\u2013${value[1]} ms`
                                        : `${String(value)} ms`;
                                    return (_jsx(TooltipItem, { color: cfg?.color, label: cfg?.label ?? String(name), value: text }));
                                } }) }), _jsx(Area, { type: "monotone", dataKey: "baseline", stroke: "none", fill: "url(#fill-hrv-baseline)", connectNulls: true, dot: false, activeDot: false, isAnimationActive: animate }), _jsx(Line, { type: "monotone", dataKey: "weekly", stroke: HRV_COLORS.weekly, strokeWidth: 2, strokeDasharray: "4 3", dot: false, connectNulls: true, isAnimationActive: animate }), _jsx(Line, { type: "monotone", dataKey: "lastNight", stroke: HRV_COLORS.lastNight, strokeWidth: 2, dot: { r: 2 }, connectNulls: true, isAnimationActive: animate })] }) }) }) }));
}
const readinessConfig = {
    score: { label: "Readiness", color: READINESS_COLORS.score },
    acuteLoad: { label: "Acute load", color: READINESS_COLORS.acuteLoad },
    recovery: { label: "Recovery", color: READINESS_COLORS.recovery },
    stress: { label: "Stress hist.", color: READINESS_COLORS.stress },
};
// Score is the headline; the rest are 0-100 factor percentages except acute
// load, which rides its own right axis.
const READINESS_FACTORS = ["recovery", "stress"];
const READINESS_LEGEND = ["score", "acuteLoad", ...READINESS_FACTORS];
function ReadinessPanel() {
    const { data, isPending } = useReadiness(HISTORY_DAYS);
    const win = usePanelWindow();
    const rows = useMemo(() => {
        const seen = new Set();
        const daily = [];
        for (const r of data?.training_readiness ?? []) {
            if (seen.has(r.calendar_date))
                continue;
            seen.add(r.calendar_date);
            if (inWindow(r.calendar_date, win))
                daily.push(r);
        }
        return daily.reverse().map((r) => ({
            date: r.calendar_date.slice(5),
            fullDate: r.calendar_date,
            level: r.level,
            score: r.score == null ? null : num(r.score),
            acuteLoad: r.acute_load == null ? null : num(r.acute_load),
            recovery: r.recovery_time_factor_percent == null
                ? null
                : num(r.recovery_time_factor_percent),
            stress: r.stress_history_factor_percent == null
                ? null
                : num(r.stress_history_factor_percent),
        }));
    }, [data, win]);
    const animate = useInitialAnimation(rows.length > 0);
    const legend = (_jsx("div", { className: "text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs", children: READINESS_LEGEND.map((k) => (_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: READINESS_COLORS[k] } }), readinessConfig[k].label] }, k))) }));
    return (_jsx(Panel, { title: "Training readiness", action: legend, className: "h-[320px] md:h-full md:flex-1", expanded: win.expanded, onExpandedChange: win.setExpanded, children: _jsx(PanelBody, { isPending: isPending, isEmpty: rows.length === 0, emptyText: "No training readiness synced yet.", children: _jsx(ChartContainer, { config: readinessConfig, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 6, right: 0, left: 0 }, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), weekLines(win.end, win.spanDays, "pct"), _jsx(XAxis, { dataKey: "date", interval: tickInterval(win.spanDays, 10), tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { yAxisId: "pct", width: 34, tickLine: false, axisLine: false, domain: [0, 100] }), _jsx(YAxis, { yAxisId: "load", orientation: "right", width: 34, tickLine: false, axisLine: false }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { formatter: (value, name) => {
                                    const key = String(name);
                                    const cfg = readinessConfig[key];
                                    const text = key === "score" || key === "acuteLoad"
                                        ? String(value)
                                        : `${String(value)}%`;
                                    return (_jsx(TooltipItem, { color: cfg?.color, label: cfg?.label ?? key, value: text }));
                                } }) }), READINESS_FACTORS.map((k) => (_jsx(Line, { yAxisId: "pct", type: "monotone", dataKey: k, stroke: READINESS_COLORS[k], strokeWidth: 1.25, strokeOpacity: 0.7, dot: false, connectNulls: true, isAnimationActive: animate }, k))), _jsx(Line, { yAxisId: "load", type: "monotone", dataKey: "acuteLoad", stroke: READINESS_COLORS.acuteLoad, strokeWidth: 2, strokeDasharray: "4 3", dot: false, connectNulls: true, isAnimationActive: animate }), _jsx(Line, { yAxisId: "pct", type: "monotone", dataKey: "score", stroke: READINESS_COLORS.score, strokeWidth: 2.5, dot: { r: 2 }, connectNulls: true, isAnimationActive: animate })] }) }) }) }));
}
// A slice of the calendar page pinned to the real current week (Mon–Sun).
// Deliberately ignores WindowNav: this is a fixed "this week" snapshot.
function WeekPanel({ className }) {
    const { activities, dayPlansByDay, objectivesByWeek, noteByWeek, racesByDay, journalByDay, journalKinds, totalsByWeekStart, } = useCalendarData();
    const weekStart = useMemo(() => startOfWeek(new Date()), []);
    const week = toIsoWeek(weekStart);
    const byDay = useMemo(() => {
        const startKey = dayKey(weekStart);
        const endKey = dayKey(addDays(weekStart, 6));
        return indexActivitiesByDay(activities, (a) => {
            const key = dayKey(new Date(a.start_time));
            return key >= startKey && key <= endKey;
        });
    }, [activities, weekStart]);
    return (_jsx("div", { className: cn("min-h-0", className), children: _jsx(DayPlanDndProvider, { children: _jsx(WeekStrip, { weekStart: weekStart, byDay: byDay, dayPlansByDay: dayPlansByDay, racesByDay: racesByDay, journalByDay: journalByDay, journalKinds: journalKinds, totals: totalsByWeekStart.get(dayKey(weekStart)), objectives: objectivesByWeek.get(week) ?? [], weekNote: noteByWeek.get(week) }) }) }));
}
// Each row is one third of the window on md+, so panels stay a uniform,
// window-proportional height and the page simply scrolls as rows are added.
const ROW = "md:h-[calc((100svh-4rem)/3)] md:min-h-[260px]";
export function Analysis() {
    return (_jsx(WindowNavProvider, { children: _jsx(AnalysisPanels, {}) }));
}
function AnalysisPanels() {
    return (_jsxs("div", { className: "flex flex-col gap-4 p-4", children: [_jsx("div", { className: "flex flex-col gap-4 md:h-[calc((100svh-4rem)/4)] md:min-h-[200px] md:flex-row", children: _jsx(WeekPanel, { className: "h-[220px] md:h-full md:flex-1" }) }), _jsxs("div", { className: cn("flex flex-col gap-4 md:flex-row", ROW), children: [_jsx(LoadPanel, { title: "Running load", series: RUNNING_SERIES, className: "h-[280px] md:h-full md:flex-[2]" }), _jsx(LoadPanel, { title: "Climbing & weights load", series: EFFORT_SERIES, className: "h-[280px] md:h-full md:flex-1" }), _jsx(MonthMini, { className: "aspect-square h-[280px] md:h-full md:shrink-0" })] }), _jsxs("div", { className: cn("flex flex-col gap-4 md:flex-row", ROW), children: [_jsx(SleepPanel, {}), _jsx(HrvPanel, {})] }), _jsxs("div", { className: cn("flex flex-col gap-4 md:flex-row", ROW), children: [_jsx(ReadinessPanel, {}), _jsx(WeeklyHrZones, { className: "aspect-square h-[280px] md:h-full md:shrink-0" })] }), _jsx(ReadinessSection, {})] }));
}
