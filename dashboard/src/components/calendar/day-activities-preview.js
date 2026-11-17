import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { categoryColor, categoryIcon, categoryOf } from "@/lib/activity-types";
import { ActivityPreview } from "./activity-preview";
import { eventInfo } from "./model";
// One tappable row per activity, for days holding more than one session.
function ActivityRow({ a }) {
    const category = categoryOf(a.activity_type, a.subtype);
    const Icon = categoryIcon[category];
    return (_jsxs(Link, { to: `/activities/${a.id}`, className: "hover:bg-accent focus-visible:ring-ring flex items-center gap-2 rounded-md px-2 py-1.5 leading-tight transition-colors focus-visible:ring-2 focus-visible:outline-none", children: [_jsx(Icon, { size: 16, className: "shrink-0", style: { color: categoryColor[category] } }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("div", { className: "truncate text-sm font-medium", children: a.name ?? a.activity_type ?? "Activity" }), _jsx("div", { className: "text-muted-foreground truncate text-xs", children: eventInfo(a) })] })] }));
}
// What a day's dot stands for, as a card: a single session shows its route and
// headline numbers, several show a list to pick from. Both lead to the activity
// page.
export function DayActivitiesPreview({ day, activities, }) {
    const heading = day.toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "long",
    });
    if (activities.length === 1) {
        return (_jsx(Link, { to: `/activities/${activities[0].id}`, className: "block", children: _jsx(ActivityPreview, { id: activities[0].id, showProfile: false }) }));
    }
    return (_jsxs("div", { className: "flex flex-col gap-1 p-2", children: [_jsx("div", { className: "text-muted-foreground px-2 pt-1 text-[10px] font-medium tracking-wide uppercase", children: heading }), activities.map((a) => (_jsx(ActivityRow, { a: a }, a.id)))] }));
}
