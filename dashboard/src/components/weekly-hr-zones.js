import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart";
import { addDays, startOfWeek } from "@/components/calendar/model";
import { graphQLClient } from "@/graphql/client";
import { categoryOf } from "@/lib/activity-types";
import { fmtDuration } from "@/lib/format";
import { cn } from "@/lib/utils";
// One red (the theme's autumnRed), fading in intensity toward Z5 so the hardest
// zone reads strongest and the easy zones recede.
const RED = "#C34043";
const ZONES = [
    { zone: 1, label: "Z1", min: 0, max: 119, opacity: 0.2 },
    { zone: 2, label: "Z2", min: 120, max: 139, opacity: 0.4 },
    { zone: 3, label: "Z3", min: 140, max: 159, opacity: 0.6 },
    { zone: 4, label: "Z4", min: 160, max: 169, opacity: 0.8 },
    { zone: 5, label: "Z5", min: 170, max: Infinity, opacity: 1 },
];
// A sample represents the seconds until the next one, so a gap longer than this
// means the watch was paused rather than the effort continuing.
const MAX_GAP_S = 60;
// Full-resolution samples: one row per FIT record, `elapsed_s` measured from the
// activity's start. Rows are grouped by activity and ordered within it, so a
// zone gets the time between each sample and the next one in the same activity.
// The activities list rides along so we can keep only running samples.
const QUERY = `
  query WeekHrRunning($start: timestamptz!, $end: timestamptz!) {
    activities(where: { start_time: { _gte: $start, _lt: $end } }) {
      id
      activity_type
      subtype
    }
    activity_samples(
      where: { recorded_at: { _gte: $start, _lt: $end }, hr: { _is_null: false } }
      order_by: [{ activity_id: asc }, { elapsed_s: asc }]
    ) {
      activity_id
      elapsed_s
      hr
    }
  }
`;
function zoneOf(bpm) {
    for (const z of ZONES)
        if (bpm <= z.max)
            return z.zone;
    return 5;
}
function accumulate(data) {
    const seconds = new Map(ZONES.map((z) => [z.zone, 0]));
    let skipped = 0;
    // This chart is running only, so ignore samples from any other sport.
    const running = new Set((data?.activities ?? [])
        .filter((a) => categoryOf(a.activity_type, a.subtype) === "running")
        .map((a) => String(a.id)));
    const samples = data?.activity_samples ?? [];
    for (let i = 0; i < samples.length - 1; i++) {
        const cur = samples[i];
        const next = samples[i + 1];
        const curId = String(cur.activity_id);
        if (!running.has(curId))
            continue;
        // The next row closes this interval only if it is the same activity.
        if (String(next.activity_id) !== curId)
            continue;
        const dt = next.elapsed_s - cur.elapsed_s;
        const bpm = cur.hr;
        if (dt <= 0)
            continue;
        if (dt > MAX_GAP_S || !bpm || bpm <= 0) {
            skipped += Math.min(Math.max(dt, 0), MAX_GAP_S);
            continue;
        }
        seconds.set(zoneOf(bpm), (seconds.get(zoneOf(bpm)) ?? 0) + dt);
    }
    return { seconds, skipped };
}
const chartConfig = {
    seconds: { label: "Time" },
};
// A bar drawn with a rounded top and only top + side borders (no baseline),
// matching the faded-fill-with-stroke look of the other charts.
function ZoneBar(props) {
    const { x = 0, y = 0, width = 0, height = 0, fill } = props;
    if (height <= 0 || width <= 0)
        return null;
    const r = Math.min(4, width / 2, height);
    const outline = `M ${x} ${y + height} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} L ${x + width - r} ${y} Q ${x + width} ${y} ${x + width} ${y + r} L ${x + width} ${y + height}`;
    return (_jsxs("g", { children: [_jsx("path", { d: `${outline} Z`, fill: fill, stroke: "none" }), _jsx("path", { d: outline, fill: "none", stroke: RED, strokeWidth: 1.5, strokeLinejoin: "round" })] }));
}
function Message({ children }) {
    return (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: children }));
}
export function WeeklyHrZones({ className }) {
    const [offsetWeeks, setOffsetWeeks] = useState(0);
    const { start, end } = useMemo(() => {
        const s = addDays(startOfWeek(new Date()), offsetWeeks * 7);
        return { start: s, end: addDays(s, 7) };
    }, [offsetWeeks]);
    const { data, isPending, error } = useQuery({
        queryKey: ["week-hr-zones", start.toISOString()],
        queryFn: () => graphQLClient.request(QUERY, {
            start: start.toISOString(),
            end: end.toISOString(),
        }),
    });
    const { rows, total } = useMemo(() => {
        const { seconds } = accumulate(data);
        const sum = [...seconds.values()].reduce((a, b) => a + b, 0);
        return {
            total: sum,
            rows: ZONES.map((z) => {
                const s = seconds.get(z.zone) ?? 0;
                return {
                    zone: z.label,
                    range: z.max === Infinity ? `${z.min}+ bpm` : `${z.min}–${z.max} bpm`,
                    opacity: z.opacity,
                    seconds: s,
                    text: s > 0 ? fmtDuration(s) : "",
                };
            }),
        };
    }, [data]);
    const weekLabel = offsetWeeks === 0
        ? "This week"
        : `${start.toLocaleDateString(undefined, { day: "numeric", month: "short" })} – ${addDays(end, -1).toLocaleDateString(undefined, { day: "numeric", month: "short" })}`;
    return (_jsxs(Card, { className: cn("min-h-0 gap-2 py-3", className), children: [_jsxs(CardHeader, { className: "px-4", children: [_jsxs(CardTitle, { className: "text-sm font-medium", children: ["Heart-rate zones", _jsx("span", { className: "text-muted-foreground ml-2 font-normal", children: weekLabel })] }), _jsx(CardAction, { children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: "text-muted-foreground text-sm tabular-nums", children: total > 0 ? fmtDuration(total) : "" }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(Button, { variant: "ghost", size: "icon", className: "size-6", onClick: () => setOffsetWeeks((w) => w - 1), children: _jsx(ChevronLeft, { className: "size-4" }) }), _jsx(Button, { variant: "ghost", size: "icon", className: "size-6", disabled: offsetWeeks >= 0, onClick: () => setOffsetWeeks((w) => Math.min(0, w + 1)), children: _jsx(ChevronRight, { className: "size-4" }) })] })] }) })] }), _jsx(CardContent, { className: "min-h-0 flex-1 px-4 pb-1", children: _jsx(ZoneChart, { isPending: isPending, error: error, total: total, rows: rows }) })] }));
}
// X-axis label under each column: the zone name with its bpm range dimmed below.
function ZoneTick({ x = 0, y = 0, payload, }) {
    const zone = ZONES.find((z) => z.label === payload?.value);
    const range = !zone
        ? ""
        : zone.max === Infinity
            ? `${zone.min}+`
            : `${zone.min}–${zone.max}`;
    return (_jsxs("g", { transform: `translate(${x},${y})`, children: [_jsx("text", { y: 13, textAnchor: "middle", className: "fill-foreground text-sm font-medium", children: payload?.value }), _jsx("text", { y: 27, textAnchor: "middle", className: "fill-muted-foreground text-xs tabular-nums", children: range })] }));
}
function ZoneChart({ isPending, error, total, rows, }) {
    if (isPending)
        return _jsx(Message, { children: "Loading\u2026" });
    if (error)
        return _jsx(Message, { children: "Could not load heart-rate data." });
    if (total === 0)
        return (_jsx(Message, { children: "No running heart-rate data this week \u2014 use \u2039 for earlier weeks." }));
    return (_jsx(ChartContainer, { config: chartConfig, className: "aspect-square h-full w-full", children: _jsxs(BarChart, { data: rows, margin: { top: 20, right: 8, left: 8, bottom: 4 }, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "hr-zone-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: RED, stopOpacity: 0.5 }), _jsx("stop", { offset: "100%", stopColor: RED, stopOpacity: 0.05 })] }) }), _jsx(CartesianGrid, { vertical: false, strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "zone", tickLine: false, axisLine: false, tickMargin: 6, interval: 0, height: 44, tick: _jsx(ZoneTick, {}) }), _jsx(YAxis, { type: "number", dataKey: "seconds", hide: true }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { hideIndicator: true, labelFormatter: (label, payload) => `${label} · ${payload?.[0]?.payload.range}`, formatter: (value) => {
                            const s = Number(value);
                            const pct = total > 0 ? Math.round((s / total) * 100) : 0;
                            return `${fmtDuration(s)} (${pct}%)`;
                        } }) }), _jsx(Bar, { dataKey: "seconds", shape: _jsx(ZoneBar, {}), fill: "url(#hr-zone-fill)", isAnimationActive: false, children: _jsx(LabelList, { dataKey: "text", position: "top", className: "fill-muted-foreground text-xs tabular-nums" }) })] }) }));
}
