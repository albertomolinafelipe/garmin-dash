import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
// The back / forward / jump-to-latest control shared by the overview panels.
// `unit` only names the step in the accessible labels, e.g. "day" or "month".
export function PanelNav({ unit, canForward, back, forward, latest, }) {
    return (_jsxs("div", { className: "text-muted-foreground flex items-center gap-1 text-xs", children: [_jsx(Button, { variant: "ghost", size: "icon", className: "size-6", onClick: back, "aria-label": `Go back one ${unit}`, children: _jsx(ChevronLeft, { className: "size-4" }) }), _jsx(Button, { variant: "ghost", size: "icon", className: "size-6", onClick: forward, disabled: !canForward, "aria-label": `Go forward one ${unit}`, children: _jsx(ChevronRight, { className: "size-4" }) }), _jsx(Button, { variant: "ghost", size: "icon", className: "size-6", onClick: latest, disabled: !canForward, "aria-label": "Jump to latest", children: _jsx(ChevronsRight, { className: "size-4" }) })] }));
}
