import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { dayKey } from "@/lib/format";
import { toIsoWeek } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { SelectableCell } from "./cell";
import { DayJournal } from "./day-journal";
import { DayPlanDialog } from "./day-plan-dialog";
import { DayPlans } from "./day-plans";
import { dayDropProps, useDayPlanDnd } from "./dnd";
import { DayEvent, DayRaces } from "./events";
import { JournalDialog } from "./journal-dialog";
import { addDays, WEEKDAYS, } from "./model";
import { ObjectiveDialog } from "./objective-dialog";
import { WeekNotePreview, WeekObjectives, WeekTotalsBlock, } from "./week-column";
import { WeekNoteDialog } from "./week-note-dialog";
// A single-week slice of the calendar: seven day columns (Mon–Sun) with their
// events. `weekStart` must be a Monday (use startOfWeek). Pass `totals` to show
// a week-totals column on the right (md+).
export function WeekStrip({ weekStart, byDay, dayPlansByDay, racesByDay, journalByDay, journalKinds, totals, objectives, weekNote, }) {
    const today = dayKey(new Date());
    const dnd = useDayPlanDnd();
    const week = toIsoWeek(weekStart);
    const [planTarget, setPlanTarget] = useState(null);
    const [objectiveTarget, setObjectiveTarget] = useState(null);
    const [noteWeek, setNoteWeek] = useState(null);
    const [journalTarget, setJournalTarget] = useState(null);
    const showTotals = totals !== undefined || objectives !== undefined;
    const weekActivities = showTotals ? Array.from(byDay.values()).flat() : [];
    return (_jsxs("div", { className: "bg-card flex h-full overflow-hidden rounded-lg border", children: [_jsx(DayPlanDialog, { target: planTarget, onClose: () => setPlanTarget(null) }), _jsx(ObjectiveDialog, { target: objectiveTarget, onClose: () => setObjectiveTarget(null) }), _jsx(WeekNoteDialog, { week: noteWeek, note: weekNote, onClose: () => setNoteWeek(null) }), _jsx(JournalDialog, { target: journalTarget, onClose: () => setJournalTarget(null) }), _jsx("div", { className: "grid min-w-0 flex-1 grid-cols-7", children: Array.from({ length: 7 }, (_, i) => i).map((i) => {
                    const day = addDays(weekStart, i);
                    const key = dayKey(day);
                    const events = byDay.get(key) ?? [];
                    const isToday = key === today;
                    return (_jsxs(SelectableCell, { ...dayDropProps(dnd, day), label: `Add plan on ${day.toLocaleDateString()}`, onSelect: () => setPlanTarget({ day }), className: "flex min-h-0 min-w-0 flex-col border-r last:border-r-0", contentClassName: "flex min-h-0 flex-1 flex-col", children: [_jsxs("div", { className: cn("flex items-baseline justify-between gap-1 border-b px-1.5 py-1", isToday && "bg-accent/50"), children: [_jsx("span", { className: "text-muted-foreground text-[10px] font-medium tracking-wide uppercase", children: WEEKDAYS[i] }), _jsx("span", { className: cn("text-xs", isToday ? "font-semibold" : "text-muted-foreground"), children: day.getDate() })] }), _jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-1 pt-2", children: [journalByDay ? (_jsx(DayJournal, { day: day, byDay: journalByDay, kinds: journalKinds, onEdit: (entry) => setJournalTarget({ day, entry }) })) : null, _jsx(DayRaces, { day: day, byDay: racesByDay, activitiesByDay: byDay }), events.map((a) => (_jsx(DayEvent, { a: a, isRace: (racesByDay?.get(key)?.length ?? 0) > 0 }, a.id))), dayPlansByDay ? (_jsx(DayPlans, { day: day, byDay: dayPlansByDay, onEdit: (plan) => setPlanTarget({ day, plan }) })) : null] })] }, key));
                }) }), showTotals ? (_jsxs("aside", { className: "bg-muted/30 hidden w-44 shrink-0 flex-col border-l md:flex", children: [_jsx("div", { className: "flex items-center border-b px-2 py-1", children: _jsx("span", { className: "text-muted-foreground text-[10px] font-medium tracking-wide uppercase", children: "Week totals" }) }), _jsxs(SelectableCell, { label: `Edit note for ${week}`, onSelect: () => setNoteWeek(week), className: "flex min-h-0 flex-1 flex-col", contentClassName: "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2", children: [_jsx(WeekTotalsBlock, { totals: totals }), _jsx(WeekNotePreview, { note: weekNote }), objectives ? (_jsx(WeekObjectives, { objectives: objectives, activities: weekActivities, onAdd: () => setObjectiveTarget({ week }), onEdit: (objective) => setObjectiveTarget({ week, objective }) })) : null] })] })) : null] }));
}
