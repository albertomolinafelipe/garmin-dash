import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis, } from "recharts";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart";
import { stravaFactor, useGapCurve } from "@/lib/gap";
import { num } from "@/lib/queries";
const COLORS = { you: "#7E9CD8", strava: "#FFA066" };
const config = {
    you: { label: "You", color: COLORS.you },
    strava: { label: "Strava", color: COLORS.strava },
};
function fmtGrade(grade) {
    return `${grade > 0 ? "+" : ""}${grade}%`;
}
// Pace multiplier per grade at equal heart rate: this athlete's own curve,
// measured from all their runs, against Strava's population model. It changes
// slowly, so it lives with the other personal settings rather than the daily
// overview.
export function GapCurveCard() {
    const { data, isPending, isError } = useGapCurve();
    const rows = useMemo(() => (data?.gap_curve ?? []).map((point) => ({
        grade: point.grade_pct,
        you: num(point.factor),
        strava: stravaFactor(point.grade_pct),
        windows: point.windows,
        activities: point.activities,
    })), [data]);
    let empty = null;
    if (isPending)
        empty = "Loading…";
    else if (isError)
        empty = "Couldn't load the grade curve.";
    else if (rows.length === 0)
        empty = "No grade curve yet; run a sync.";
    return (_jsxs(Card, { children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { children: "Grade adjustment" }), _jsx(CardAction, { children: _jsx("div", { className: "text-muted-foreground flex items-center gap-3 text-xs", children: ["you", "strava"].map((key) => (_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: COLORS[key] } }), config[key].label] }, key))) }) })] }), _jsx(CardContent, { className: "h-[260px]", children: empty ? (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: empty })) : (_jsx(ChartContainer, { config: config, className: "aspect-auto h-full w-full", children: _jsxs(ComposedChart, { data: rows, margin: { top: 6, right: 8, left: 0 }, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "grade", type: "number", domain: ["dataMin", "dataMax"], ticks: rows.map((row) => row.grade).filter((g) => g % 10 === 0), tickFormatter: fmtGrade, tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { width: 40, tickLine: false, axisLine: false, tickFormatter: (value) => `${Number(value).toFixed(1)}×` }), _jsx(ReferenceLine, { y: 1, stroke: "currentColor", strokeOpacity: 0.3 }), _jsx(ReferenceLine, { x: 0, stroke: "currentColor", strokeOpacity: 0.3 }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { labelFormatter: (_, payload) => {
                                        const row = payload?.[0]?.payload;
                                        if (!row)
                                            return null;
                                        return `${fmtGrade(row.grade)} · ${row.windows} min from ${row.activities} runs`;
                                    }, formatter: (value, name) => {
                                        const key = name;
                                        return (_jsxs("div", { className: "flex w-full items-center justify-between gap-4", children: [_jsxs("span", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "size-2 rounded-full", style: { backgroundColor: config[key]?.color } }), _jsx("span", { className: "text-muted-foreground", children: config[key]?.label ?? String(name) })] }), _jsxs("span", { className: "text-foreground font-mono font-medium tabular-nums", children: [Number(value).toFixed(2), "\u00D7"] })] }));
                                    } }) }), _jsx(Line, { type: "monotone", dataKey: "strava", stroke: COLORS.strava, strokeWidth: 2, strokeDasharray: "4 3", dot: false }), _jsx(Line, { type: "monotone", dataKey: "you", stroke: COLORS.you, strokeWidth: 2, dot: { r: 2 } })] }) })) })] }));
}
