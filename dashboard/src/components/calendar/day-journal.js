import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { dayKey } from "@/lib/format";
import { entryTooltip, journalIcon, kindOf, SEVERITY_MAX, } from "@/lib/journal";
import { cn } from "@/lib/utils";
// Severity as filled pips, so a bad week reads at a glance without taking the
// room a number and label would. Hidden on narrow cells, where the chip is
// already down to just its icon.
function SeverityPips({ value, color }) {
    return (_jsx("span", { className: "hidden shrink-0 items-center gap-px md:inline-flex", "aria-hidden": "true", children: Array.from({ length: SEVERITY_MAX }, (_, i) => (_jsx("span", { className: "size-1 rounded-full", style: {
                backgroundColor: i < value ? color : "currentColor",
                opacity: i < value ? 0.9 : 0.2,
            } }, i))) }));
}
function JournalChip({ entry, kind, isContinuation, onEdit, }) {
    const Icon = journalIcon(kind.icon);
    return (_jsxs("button", { type: "button", onClick: () => onEdit(entry), title: entryTooltip(entry, kind), "aria-label": `${kind.label}: ${entry.title}`, className: cn("flex w-full min-w-0 items-center gap-1.5 rounded-md border-l-2 px-1.5 py-1 text-left leading-tight transition-colors", "hover:bg-accent"), style: {
            borderLeftColor: kind.color,
            // A span's middle days are tinted more faintly than its first, so a
            // fortnight of trip chips doesn't shout over the activities in the
            // same cells, while the start of the span still stands out.
            backgroundColor: `color-mix(in oklab, ${kind.color} ${isContinuation ? 8 : 16}%, transparent)`,
        }, children: [_jsx(Icon, { size: 13, className: "shrink-0", style: { color: kind.color } }), _jsx("span", { className: "hidden min-w-0 flex-1 truncate text-xs font-medium md:inline", children: entry.title }), entry.severity ? (_jsx(SeverityPips, { value: entry.severity, color: kind.color })) : null] }));
}
// Journal entries covering this day, drawn above the day's activities so they
// read as context for what follows. Multi-day entries repeat their chip on
// every day they cover, which survives week wrapping and month boundaries for
// free -- a spanning bar would have to be re-clipped at each.
export function DayJournal({ day, byDay, kinds, onEdit, }) {
    const key = dayKey(day);
    const entries = byDay.get(key) ?? [];
    if (entries.length === 0)
        return null;
    // Stable order across the days of a span: by kind, then by start date, so a
    // chip doesn't jump rows as other entries begin and end around it.
    const rank = (value) => {
        const i = kinds?.findIndex((k) => k.value === value) ?? -1;
        return i < 0 ? Number.MAX_SAFE_INTEGER : i;
    };
    const ordered = [...entries].sort((a, b) => rank(a.kind) - rank(b.kind) ||
        a.start_date.localeCompare(b.start_date) ||
        String(a.id).localeCompare(String(b.id)));
    return (_jsx("div", { className: "flex flex-col gap-0.5 pb-1", children: ordered.map((entry) => (_jsx(JournalChip, { entry: entry, kind: kindOf(kinds, entry.kind), isContinuation: entry.start_date !== key, onEdit: onEdit }, String(entry.id)))) }));
}
