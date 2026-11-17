import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { categoryColor } from "@/lib/activity-types";
const GRADIENT_ID = "preview-elevation";
// Bare elevation profile for the hover preview: no axes, grid, labels or
// tooltip. It reads as a shape, not a chart, so it sits flush against the
// card's edges.
export function ElevationSparkline({ points, className, }) {
    const color = categoryColor.running;
    return (_jsx("div", { className: className, children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(AreaChart, { data: points, margin: { top: 2, right: 0, bottom: 0, left: 0 }, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: GRADIENT_ID, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: color, stopOpacity: 0.55 }), _jsx("stop", { offset: "100%", stopColor: color, stopOpacity: 0.05 })] }) }), _jsx(XAxis, { hide: true, type: "number", dataKey: "x", domain: ["dataMin", "dataMax"] }), _jsx(YAxis, { hide: true, domain: ["dataMin", "dataMax"] }), _jsx(Area, { type: "monotone", dataKey: "v", stroke: color, strokeWidth: 1.5, fill: `url(#${GRADIENT_ID})`, isAnimationActive: false, dot: false })] }) }) }));
}
