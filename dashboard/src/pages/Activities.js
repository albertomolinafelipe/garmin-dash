import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LayoutGrid, List, Search, X } from "lucide-react";
import { countActiveFilters, emptyFilters, filterActivities, filtersFromParams, filtersToParams, } from "@/components/activities/filters";
import { ActivityCards, ActivityTable } from "@/components/activities/views";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CATEGORY_ORDER, categoryColor, categoryIcon, } from "@/lib/activity-types";
import { useActivities, useRacesByDay } from "@/lib/queries";
import { cn } from "@/lib/utils";
// The slider bounds are deliberately fixed rather than data-derived, so the
// scale doesn't shift as activities are synced. Sitting at an end means "no
// bound", which keeps a full-width slider from filtering anything out.
function RangeSlider({ label, unit, max, step, value, onChange, }) {
    const low = value.min ?? 0;
    const high = value.max ?? max;
    return (_jsxs("div", { className: "grid min-w-44 flex-1 gap-1.5", children: [_jsxs("div", { className: "flex items-baseline justify-between", children: [_jsx(Label, { className: "text-xs", children: label }), _jsxs("span", { className: "text-muted-foreground text-xs tabular-nums", children: [low, "\u2013", high >= max ? `${max}+` : high, " ", unit] })] }), _jsx(Slider, { min: 0, max: max, step: step, value: [low, high], onValueChange: ([nextLow, nextHigh]) => onChange({
                    min: nextLow === 0 ? null : nextLow,
                    max: nextHigh >= max ? null : nextHigh,
                }) })] }));
}
function CategoryChips({ selected, onChange, }) {
    return (_jsx("div", { className: "flex flex-wrap gap-1.5", children: CATEGORY_ORDER.map((category) => {
            const Icon = categoryIcon[category];
            const active = selected.includes(category);
            return (_jsxs("button", { type: "button", "aria-pressed": active, onClick: () => onChange(active
                    ? selected.filter((c) => c !== category)
                    : [...selected, category]), className: cn("flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs capitalize transition-colors", active
                    ? "border-transparent text-background"
                    : "text-muted-foreground hover:bg-muted"), style: active ? { backgroundColor: categoryColor[category] } : undefined, children: [_jsx(Icon, { size: 13, style: active ? undefined : { color: categoryColor[category] } }), category] }, category));
        }) }));
}
export function Activities() {
    const { data, isPending } = useActivities();
    const racesByDay = useRacesByDay();
    const [params, setParams] = useSearchParams();
    const { filters, view, page } = useMemo(() => filtersFromParams(params), [params]);
    // Replace rather than push: dragging a slider shouldn't fill up history, but
    // the entry is still there when a detail page navigates back.
    const update = (next, nextView = view, nextPage = page) => setParams(filtersToParams({ ...filters, ...next }, nextView, nextPage), {
        replace: true,
    });
    const setView = (nextView) => update({}, nextView, 0);
    const setPage = (nextPage) => update({}, view, nextPage);
    const activities = useMemo(() => data?.activities ?? [], [data]);
    const filtered = useMemo(() => filterActivities(activities, filters), [activities, filters]);
    const activeFilters = countActiveFilters(filters);
    const patch = (next) => update(next, view, 0);
    return (_jsxs("div", { className: "flex h-full min-h-0 flex-col gap-4 p-4", children: [_jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight", children: "Activities" }), _jsxs("p", { className: "text-muted-foreground text-sm", children: [filtered.length, " of ", activities.length, " activities"] })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("div", { className: "relative w-full sm:w-80", children: [_jsx(Search, { className: "text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" }), _jsx(Input, { value: filters.search, onChange: (event) => patch({ search: event.currentTarget.value }), placeholder: "Search name, type or place\u2026", "aria-label": "Search activities", className: "pl-9" })] }), _jsxs(ToggleGroup, { type: "single", value: view, onValueChange: (next) => next && setView(next), variant: "outline", children: [_jsx(ToggleGroupItem, { value: "list", "aria-label": "List view", children: _jsx(List, { className: "size-4" }) }), _jsx(ToggleGroupItem, { value: "cards", "aria-label": "Card view", children: _jsx(LayoutGrid, { className: "size-4" }) })] })] })] }), _jsxs("div", { className: "flex flex-wrap items-end gap-x-6 gap-y-3 rounded-lg border p-3", children: [_jsxs("div", { className: "grid gap-1.5", children: [_jsx(Label, { className: "text-xs", children: "Date range" }), _jsx(DateRangePicker, { from: filters.from, to: filters.to, onChange: ({ from, to }) => patch({ from, to }) })] }), _jsxs("div", { className: "grid gap-1.5", children: [_jsx(Label, { className: "text-xs", children: "Sports" }), _jsx(CategoryChips, { selected: filters.categories, onChange: (categories) => patch({ categories }) })] }), _jsx(RangeSlider, { label: "Distance", unit: "km", max: 80, step: 1, value: filters.distanceKm, onChange: (distanceKm) => patch({ distanceKm }) }), _jsx(RangeSlider, { label: "Duration", unit: "h", max: 24, step: 0.5, value: filters.durationH, onChange: (durationH) => patch({ durationH }) }), _jsx(RangeSlider, { label: "Elevation", unit: "m", max: 5000, step: 50, value: filters.elevationM, onChange: (elevationM) => patch({ elevationM }) }), _jsxs(Button, { variant: "ghost", size: "sm", disabled: activeFilters === 0, onClick: () => patch({ ...emptyFilters, search: filters.search }), children: [_jsx(X, { className: "size-4" }), "Clear", activeFilters > 0 ? (_jsx(Badge, { variant: "secondary", className: "tabular-nums", children: activeFilters })) : null] })] }), _jsx(Card, { className: "min-h-0 flex-1 gap-0 overflow-hidden py-0", children: _jsxs(CardContent, { className: "h-full overflow-auto px-0", children: [view === "list" ? (_jsx(ActivityTable, { activities: filtered, racesByDay: racesByDay })) : null, view === "cards" ? (_jsx(ActivityCards, { activities: filtered, racesByDay: racesByDay, page: page, onPageChange: setPage })) : null, isPending && (_jsx("div", { className: "text-muted-foreground flex h-40 items-center justify-center text-sm", children: "Loading activities\u2026" })), !isPending && filtered.length === 0 && (_jsx("div", { className: "text-muted-foreground flex h-40 items-center justify-center text-sm", children: activities.length === 0
                                ? "No activities synced yet."
                                : "No activities match your filters." }))] }) })] }));
}
