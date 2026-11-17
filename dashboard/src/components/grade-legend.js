import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { GRADE_BANDS } from "@/lib/grade";
import { cn } from "@/lib/utils";
// Colour key for grade-coloured routes and profiles, flat to steep.
export function GradeLegend({ className }) {
    return (_jsx("div", { className: cn("text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums", className), children: GRADE_BANDS.map((band) => (_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "size-2 rounded-[2px]", style: { backgroundColor: band.color }, "aria-hidden": true }), band.label] }, band.label))) }));
}
