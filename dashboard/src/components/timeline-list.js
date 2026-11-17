import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
// A chronologically-sorted list (oldest first) that keeps past items mounted
// but scrolled above the fold. The upcoming block is forced to at least the
// viewport height (min-h-full), so past items always sit above it and the
// view rests with the first upcoming item at the top — even when there are
// only a couple of items. A single mount-time scroll positions it; no
// measurement feedback loop.
export function TimelineList({ items, getKey, isPast, renderItem, loading, empty, }) {
    const scrollRef = useRef(null);
    const upcomingRef = useRef(null);
    const firstUpcoming = items.findIndex((item) => !isPast(item));
    // Everything is past → split sits at the end; otherwise at the first upcoming.
    const splitIndex = firstUpcoming === -1 ? items.length : firstUpcoming;
    const past = items.slice(0, splitIndex);
    const upcoming = items.slice(splitIndex);
    useLayoutEffect(() => {
        const container = scrollRef.current;
        const upcomingEl = upcomingRef.current;
        if (!container || !upcomingEl)
            return;
        container.scrollTop = upcomingEl.offsetTop;
    }, [splitIndex, items.length]);
    if (!loading && items.length === 0) {
        return _jsx("div", { className: "min-h-0 flex-1 overflow-y-auto p-2", children: empty });
    }
    return (_jsxs("div", { ref: scrollRef, className: "relative min-h-0 flex-1 overflow-y-auto p-2", children: [past.length > 0 ? (_jsx("ul", { className: "flex flex-col gap-1", children: past.map((item) => (_jsx("li", { children: renderItem(item) }, getKey(item)))) })) : null, _jsxs("div", { ref: upcomingRef, className: "flex min-h-full flex-col", children: [past.length > 0 ? (_jsx(PreviousMarker, { onClick: () => scrollRef.current?.scrollTo({ top: 0 }) })) : null, _jsx("ul", { className: "flex flex-col gap-1", children: upcoming.map((item) => (_jsx("li", { children: renderItem(item) }, getKey(item)))) })] })] }));
}
function PreviousMarker({ onClick }) {
    return (_jsx("div", { className: "flex justify-center py-1", children: _jsxs(Button, { variant: "ghost", size: "sm", className: "text-muted-foreground h-7 gap-1 text-xs", onClick: onClick, children: [_jsx(ChevronUp, { className: "size-3.5" }), "Previous"] }) }));
}
