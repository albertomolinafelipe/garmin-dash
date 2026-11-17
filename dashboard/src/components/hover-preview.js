import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { HoverCard, HoverCardContent, HoverCardTrigger, } from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";
// Generic hover affordance: wraps any trigger and shows arbitrary content beside
// it. `content` is a function, not a node, so expensive previews (maps, queries)
// are only constructed once the card actually opens and are torn down on close.
// Nothing here knows what it is previewing — see ActivityPreview for a consumer.
//
// Uncontrolled by default; pass `open`/`onOpenChange` when the trigger also has
// to open the card on click, which hover alone cannot do on touch.
export function HoverPreview({ children, content, className, side = "right", align = "start", openDelay = 350, closeDelay = 100, open: openProp, onOpenChange, }) {
    const [uncontrolled, setUncontrolled] = useState(false);
    const open = openProp ?? uncontrolled;
    const setOpen = onOpenChange ?? setUncontrolled;
    return (_jsxs(HoverCard, { open: open, onOpenChange: setOpen, openDelay: openDelay, closeDelay: closeDelay, children: [_jsx(HoverCardTrigger, { asChild: true, children: children }), _jsx(HoverCardContent, { side: side, align: align, className: cn("w-80 overflow-hidden p-0", className), children: open ? content() : null })] }));
}
