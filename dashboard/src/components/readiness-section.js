import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo } from "react";
import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis, } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart";
import { num, useReadiness } from "@/lib/queries";
import { ACWR_SWEET_HIGH, ACWR_SWEET_LOW, ACWR_WINDOW, dailyReadiness, fmtRecovery, humanize, loadSeries, READINESS_FACTORS, readinessDrivers, scoreColor, tierColor, tierRank, } from "@/lib/readiness";
const HISTORY = 180;
const POS = "#76946A";
const CAUTION = "#DCA561";
const NEG = "#C34043";
// Rendered at the bottom of the Analysis page: the four readiness panels laid
// out as two rows — Today + Load balance on top, the two bar plots below.
export function ReadinessSection() {
    const { data, isPending } = useReadiness(HISTORY);
    const daily = useMemo(() => dailyReadiness(data?.training_readiness), [data]);
    const today = daily.length ? daily[daily.length - 1] : null;
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex items-center gap-3 pt-2", children: [_jsx("span", { className: "text-muted-foreground text-xs font-medium tracking-wide uppercase", children: "Training readiness" }), _jsx("div", { className: "bg-border h-px flex-1" })] }), isPending ? (_jsx(Centered, { children: "Loading\u2026" })) : !today ? (_jsx(Centered, { children: "No training readiness synced yet." })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]", children: [_jsx(TodayCard, { today: today }), _jsx(LoadBalanceCard, { today: today, daily: daily })] }), _jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [_jsx(FactorBreakdown, { today: today }), _jsx(DriversCard, { daily: daily })] })] }))] }));
}
function TodayCard({ today }) {
    const score = today.score == null ? null : num(today.score);
    const color = scoreColor(score);
    const headline = humanize(today.feedback_short);
    const recovery = fmtRecovery(today.recovery_time == null ? null : num(today.recovery_time));
    const recoveryWhy = humanize(today.recovery_time_change_phrase);
    return (_jsxs(Card, { className: "gap-2 py-3", children: [_jsx(CardHeader, { className: "px-4", children: _jsxs(CardTitle, { className: "text-sm font-medium", children: ["Today \u00B7 ", today.calendar_date] }) }), _jsxs(CardContent, { className: "flex flex-col gap-4 px-4", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsx("div", { className: "flex size-24 shrink-0 items-center justify-center rounded-full border-4 font-mono text-4xl font-semibold tabular-nums", style: { borderColor: color, color }, children: score ?? "—" }), _jsxs("div", { className: "min-w-0", children: [_jsx("span", { className: "inline-flex rounded-md px-2 py-0.5 text-xs font-medium", style: { backgroundColor: `${color}22`, color }, children: humanize(today.level) || "Unknown" }), headline && (_jsx("p", { className: "text-foreground mt-2 text-lg leading-tight font-medium", children: headline }))] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [_jsxs(Stat, { label: "Recovery", children: [recovery, recoveryWhy && (_jsxs("span", { className: "text-muted-foreground ml-1 text-xs", children: ["\u00B7 ", recoveryWhy.toLowerCase()] }))] }), _jsx(Stat, { label: "Acute load", children: today.acute_load == null ? "—" : num(today.acute_load) })] })] })] }));
}
function FactorBreakdown({ today }) {
    const factors = READINESS_FACTORS.map((f) => {
        const pct = today[f.percentField];
        const tier = today[f.feedbackField];
        return {
            key: f.key,
            label: f.label,
            pct: pct == null ? null : num(pct),
            tier,
        };
    }).sort((a, b) => {
        const rank = tierRank(a.tier) - tierRank(b.tier);
        return rank !== 0 ? rank : (a.pct ?? 0) - (b.pct ?? 0);
    });
    const limiter = factors.find((f) => f.pct != null);
    return (_jsxs(Card, { className: "gap-2 py-3", children: [_jsx(CardHeader, { className: "px-4", children: _jsx(CardTitle, { className: "text-sm font-medium", children: "What's driving today's score" }) }), _jsxs(CardContent, { className: "px-4", children: [limiter && (_jsxs("p", { className: "text-muted-foreground mb-3 text-xs", children: ["Weakest factor:", " ", _jsx("span", { style: { color: tierColor(limiter.tier) }, children: limiter.label }), " ", "(", humanize(limiter.tier).toLowerCase() || "no data", ")"] })), _jsx("div", { className: "flex flex-col gap-2.5", children: factors.map((f) => (_jsxs("div", { className: "flex items-center gap-3 text-sm", children: [_jsx("span", { className: "w-24 shrink-0 truncate", children: f.label }), _jsx("div", { className: "bg-muted relative h-2.5 flex-1 overflow-hidden rounded-full", children: _jsx("div", { className: "h-full rounded-full transition-all", style: {
                                            width: `${f.pct ?? 0}%`,
                                            backgroundColor: tierColor(f.tier),
                                        } }) }), _jsxs("span", { className: "text-muted-foreground w-28 shrink-0 text-right text-xs", children: [_jsx("span", { className: "text-foreground font-mono tabular-nums", children: f.pct ?? "—" }), " ", humanize(f.tier).toLowerCase()] })] }, f.key))) })] })] }));
}
function LoadBalanceCard({ today, daily, }) {
    const points = useMemo(() => loadSeries(daily), [daily]);
    const recent = points.slice(-90);
    const ratio = points.length ? points[points.length - 1].ratio : null;
    const acwrFeedback = humanize(today.acwr_factor_feedback);
    return (_jsxs(Card, { className: "gap-2 py-3", children: [_jsx(CardHeader, { className: "px-4", children: _jsxs(CardTitle, { className: "text-sm font-medium", children: ["Load balance \u00B7 acute vs ", ACWR_WINDOW, "-day average"] }) }), _jsxs(CardContent, { className: "flex flex-col gap-4 px-4 lg:flex-row", children: [_jsx("div", { className: "h-[240px] min-w-0 flex-1", children: _jsx(ChartContainer, { config: LOAD_CONFIG, className: "h-full w-full", children: _jsxs(ComposedChart, { data: recent, margin: { top: 6, right: 4, left: 0 }, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "fill-acute-load", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: LOAD_COLORS.acute, stopOpacity: 0.35 }), _jsx("stop", { offset: "100%", stopColor: LOAD_COLORS.acute, stopOpacity: 0.02 })] }) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }), _jsx(XAxis, { dataKey: "date", interval: 14, tickLine: false, axisLine: false, tickMargin: 6 }), _jsx(YAxis, { width: 34, tickLine: false, axisLine: false }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, {}) }), _jsx(Area, { type: "monotone", dataKey: "acute", name: "Acute load", stroke: LOAD_COLORS.acute, fill: "url(#fill-acute-load)", strokeWidth: 1.75, dot: false, connectNulls: true }), _jsx(Line, { type: "monotone", dataKey: "chronic", name: "Chronic (28d)", stroke: LOAD_COLORS.chronic, strokeWidth: 1.5, strokeDasharray: "4 3", dot: false, connectNulls: true })] }) }) }), _jsx("div", { className: "lg:w-64 lg:shrink-0", children: _jsx(AcwrGauge, { ratio: ratio, feedback: acwrFeedback }) })] })] }));
}
function AcwrGauge({ ratio, feedback, }) {
    const LO = 0.5;
    const HI = 2.0;
    const pos = (v) => ((Math.max(LO, Math.min(HI, v)) - LO) / (HI - LO)) * 100;
    const inZone = ratio != null && ratio >= ACWR_SWEET_LOW && ratio <= ACWR_SWEET_HIGH;
    const status = ratio == null
        ? "—"
        : ratio < ACWR_SWEET_LOW
            ? "Detraining"
            : ratio > ACWR_SWEET_HIGH
                ? "Ramping fast"
                : "Balanced";
    return (_jsxs("div", { className: "flex h-full flex-col justify-center gap-2", children: [_jsxs("div", { className: "flex items-baseline gap-2", children: [_jsx("span", { className: "font-mono text-3xl font-semibold tabular-nums", style: { color: inZone ? POS : CAUTION }, children: ratio == null ? "—" : ratio.toFixed(2) }), _jsx("span", { className: "text-muted-foreground text-xs", children: "acute : chronic" })] }), _jsxs("div", { className: "relative mt-1 h-3 w-full rounded-full", style: { backgroundColor: `${NEG}40` }, children: [_jsx("div", { className: "absolute top-0 h-full rounded-sm", style: {
                            left: `${pos(ACWR_SWEET_LOW)}%`,
                            width: `${pos(ACWR_SWEET_HIGH) - pos(ACWR_SWEET_LOW)}%`,
                            backgroundColor: `${POS}66`,
                        } }), ratio != null && (_jsx("div", { className: "border-background absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white", style: { left: `${pos(ratio)}%` } }))] }), _jsxs("div", { className: "text-muted-foreground flex justify-between text-[10px]", children: [_jsx("span", { children: "detrain" }), _jsx("span", { children: "sweet spot" }), _jsx("span", { children: "injury risk" })] }), _jsxs("p", { className: "mt-1 text-sm", children: [_jsx("span", { className: "font-medium", style: { color: inZone ? POS : CAUTION }, children: status }), feedback && (_jsxs("span", { className: "text-muted-foreground", children: [" ", "\u00B7 Garmin: ", feedback.toLowerCase()] }))] })] }));
}
function DriversCard({ daily }) {
    const drivers = useMemo(() => readinessDrivers(daily), [daily]);
    const max = Math.max(0.001, ...drivers.map((d) => Math.abs(d.r)));
    return (_jsxs(Card, { className: "gap-2 py-3", children: [_jsx(CardHeader, { className: "px-4", children: _jsxs(CardTitle, { className: "text-sm font-medium", children: ["What moves your readiness \u00B7 last ", daily.length, " days"] }) }), _jsxs(CardContent, { className: "px-4", children: [_jsx("p", { className: "text-muted-foreground mb-3 text-xs", children: "How strongly your daily score tracks each signal (Pearson r). Longer bar = bigger swing factor for you." }), _jsx("div", { className: "flex flex-col gap-2.5", children: drivers.map((d) => (_jsxs("div", { className: "flex items-center gap-3 text-sm", children: [_jsx("span", { className: "w-28 shrink-0 truncate", children: d.label }), _jsx("div", { className: "bg-muted relative h-2.5 flex-1 overflow-hidden rounded-full", children: _jsx("div", { className: "h-full rounded-full", style: {
                                            width: `${(Math.abs(d.r) / max) * 100}%`,
                                            backgroundColor: d.r >= 0 ? POS : NEG,
                                        } }) }), _jsxs("span", { className: "text-muted-foreground w-32 shrink-0 text-right text-xs", children: [_jsxs("span", { className: "text-foreground font-mono tabular-nums", children: [d.r >= 0 ? "+" : "", d.r.toFixed(2)] }), " ", d.strength] })] }, d.key))) })] })] }));
}
function Stat({ label, children, }) {
    return (_jsxs("div", { className: "bg-muted/40 rounded-md px-3 py-2", children: [_jsx("div", { className: "text-muted-foreground text-xs", children: label }), _jsx("div", { className: "text-foreground font-medium", children: children })] }));
}
function Centered({ children }) {
    return (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center p-8 text-sm", children: children }));
}
const LOAD_COLORS = { acute: "#C34043", chronic: "#7E9CD8" };
const LOAD_CONFIG = {
    acute: { label: "Acute load", color: LOAD_COLORS.acute },
    chronic: { label: "Chronic (28d)", color: LOAD_COLORS.chronic },
};
