import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { Cell, Pie, PieChart } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { graphQLClient } from "@/graphql/client";
import { SLEEP_STAGE_COLORS } from "@/lib/sleep";
import { cn } from "@/lib/utils";
// Total sleep as h:mm (e.g. 7:40) rather than the "7h 40m" used elsewhere.
function hhmm(seconds) {
    if (!seconds)
        return "—";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}:${String(m).padStart(2, "0")}`;
}
const STAGES = [
    {
        key: "deep",
        label: "Deep",
        field: "deep_sleep_s",
        color: SLEEP_STAGE_COLORS.deep,
    },
    {
        key: "light",
        label: "Light",
        field: "light_sleep_s",
        color: SLEEP_STAGE_COLORS.light,
    },
    {
        key: "rem",
        label: "REM",
        field: "rem_sleep_s",
        color: SLEEP_STAGE_COLORS.rem,
    },
    {
        key: "awake",
        label: "Awake",
        field: "awake_s",
        color: SLEEP_STAGE_COLORS.awake,
    },
];
const QUERY = `
	query DaySleep($date: date!) {
		sleep(where: { calendar_date: { _eq: $date } }, limit: 1) {
			total_sleep_s
			deep_sleep_s
			light_sleep_s
			rem_sleep_s
			awake_s
			sleep_score
		}
	}
`;
const chartConfig = Object.fromEntries(STAGES.map((s) => [s.key, { label: s.label, color: s.color }]));
const num = (v) => v == null ? 0 : Number(v);
export function DaySleepPanel({ date, className, }) {
    const { data, isPending } = useQuery({
        queryKey: ["day-sleep", date],
        queryFn: () => graphQLClient.request(QUERY, { date }),
    });
    const night = data?.sleep[0];
    const rows = night
        ? STAGES.map((s) => ({
            stage: s.key,
            label: s.label,
            color: s.color,
            seconds: num(night[s.field]),
        })).filter((r) => r.seconds > 0)
        : [];
    const score = night?.sleep_score == null ? null : Math.round(num(night.sleep_score));
    const total = num(night?.total_sleep_s);
    return (
    // No title: the ring and stage colours identify it, and the card stays
    // short enough not to set the height of the row it sits in.
    _jsx(Card, { "aria-label": "Sleep", className: cn("aspect-square gap-0 py-2", className), children: _jsx(CardContent, { className: "relative min-h-0 flex-1 px-2", children: isPending || !night || rows.length === 0 ? (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: isPending ? "Loading…" : "No sleep for this day." })) : (_jsxs(_Fragment, { children: [_jsx(ChartContainer, { config: chartConfig, className: "h-full w-full", children: _jsx(PieChart, { children: _jsx(Pie, { data: rows, dataKey: "seconds", nameKey: "label", innerRadius: "62%", outerRadius: "90%", paddingAngle: 8, isAnimationActive: false, children: rows.map((r) => (_jsx(Cell, { fill: r.color, fillOpacity: 0.25, stroke: r.color, strokeWidth: 1.5 }, r.stage))) }) }) }), _jsxs("div", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center", children: [score != null && (_jsx("span", { className: "text-2xl font-semibold tabular-nums leading-none", children: score })), _jsx("span", { className: "text-muted-foreground mt-1 text-sm font-medium tabular-nums", children: hhmm(total) })] })] })) }) }));
}
