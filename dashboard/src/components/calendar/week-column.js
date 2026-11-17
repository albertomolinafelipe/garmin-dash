import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CATEGORY_ORDER, categoryColor, categoryIcon, iconifyIcon, sportColor, } from "@/lib/activity-types";
import { METRIC_META, sportIcon } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { objectiveActual } from "./model";
const PlusIcon = iconifyIcon("mdi:plus");
export function TotalRow({ category, value, zero, }) {
    const Icon = categoryIcon[category];
    return (_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx(Icon, { size: 12, className: "shrink-0", style: { color: categoryColor[category] } }), _jsx("span", { className: cn("text-xs font-semibold", zero && "text-muted-foreground font-normal"), children: value })] }));
}
// Run/climb/strength totals for one week, matching the calendar's totals column.
export function WeekTotalsBlock({ totals }) {
    return (_jsxs("div", { className: "flex flex-col gap-1", children: [_jsxs("div", { className: "flex items-start gap-1.5", children: [_jsx(categoryIcon.running, { size: 12, className: "mt-0.5 shrink-0", style: { color: categoryColor.running } }), _jsxs("div", { className: "leading-tight", children: [_jsxs("div", { className: cn("text-xs font-semibold", !totals?.runKm && "text-muted-foreground font-normal"), children: [(totals?.runKm ?? 0).toFixed(1), " km"] }), _jsxs("div", { className: "text-muted-foreground text-[11px]", children: [(totals?.runH ?? 0).toFixed(1), " h \u00B7 ", Math.round(totals?.runVert ?? 0), " m"] })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(TotalRow, { category: "climbing", value: `${(totals?.climbH ?? 0).toFixed(1)} h`, zero: !totals?.climbH }), _jsx(TotalRow, { category: "strength", value: `${(totals?.weightsH ?? 0).toFixed(1)} h`, zero: !totals?.weightsH })] })] }));
}
// Two-segment bar: the sport-coloured part is progress towards the target, the
// `--plan` part is the overshoot beyond it.
export function ObjectiveBar({ sport, metric, target, actual, }) {
    const scale = Math.max(target, actual);
    const targetFill = scale > 0 ? (Math.min(actual, target) / scale) * 100 : 0;
    const extraFill = actual > target && scale > 0 ? ((actual - target) / scale) * 100 : 0;
    return (_jsxs("div", { role: "progressbar", "aria-label": `${sport ?? "All sports"} ${metric} progress`, "aria-valuemin": 0, "aria-valuenow": actual, "aria-valuemax": scale, className: "bg-primary/20 flex h-1.5 min-w-0 flex-1 overflow-hidden rounded-full", children: [_jsx("div", { className: "h-full transition-[width]", style: { width: `${targetFill}%`, backgroundColor: sportColor(sport) } }), extraFill > 0 ? (_jsx("div", { className: "h-full bg-[var(--plan)] transition-[width]", style: { width: `${extraFill}%` } })) : null] }));
}
const sportRank = (sport) => sport ? CATEGORY_ORDER.indexOf(sport) : -1;
// The week's objectives, each a progress bar against real activity totals.
// Objectives stack upward from the add button, which stays pinned at the bottom.
export function WeekObjectives({ objectives, activities, onAdd, onEdit, }) {
    const ordered = [...objectives].sort((a, b) => sportRank(a.sport) - sportRank(b.sport));
    return (_jsxs("div", { className: "mt-auto flex flex-col gap-1.5 pt-1.5", children: [ordered.map((o) => {
                const meta = METRIC_META[o.metric];
                const target = Number(o.target);
                const actual = objectiveActual(activities, o.metric, o.sport);
                const SportIcon = sportIcon(o.sport);
                const MetricIcon = meta?.icon;
                return (_jsxs("button", { type: "button", onClick: () => onEdit(o), className: "hover:bg-accent/60 flex items-center gap-1.5 rounded px-0.5 py-0.5 transition-colors", children: [_jsx(ObjectiveBar, { sport: o.sport, metric: o.metric, target: target, actual: actual }), _jsxs("span", { className: "text-muted-foreground flex w-24 shrink-0 items-center gap-1 text-xs tabular-nums", children: [_jsx(SportIcon, { size: 13, className: "shrink-0" }), MetricIcon ? _jsx(MetricIcon, { size: 13, className: "shrink-0" }) : null, _jsx("span", { className: "truncate", children: meta ? meta.format(target) : "" })] })] }, String(o.id)));
            }), _jsx("button", { type: "button", onClick: onAdd, "aria-label": "Add objective", className: "bg-muted-foreground/10 text-muted-foreground hover:bg-muted-foreground/20 hover:text-foreground flex w-full items-center justify-center rounded py-1 transition-colors", children: _jsx(PlusIcon, { size: 14 }) })] }));
}
// One week's cell in the totals column: totals on top, the week note in the
// middle, objectives pinned to the bottom. Clicking empty space edits the note.
export function WeekNotePreview({ note }) {
    if (!note)
        return null;
    return (_jsx("p", { className: "text-muted-foreground mt-1 line-clamp-3 text-xs leading-snug italic", children: note }));
}
