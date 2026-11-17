import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useMemo, useRef, } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useUpdateDayPlanMutation } from "@/graphql/hooks";
import { dayKey } from "@/lib/format";
const DayPlanDndContext = createContext(null);
export function DayPlanDndProvider({ children }) {
    const dragged = useRef(null);
    const update = useUpdateDayPlanMutation();
    const queryClient = useQueryClient();
    const onDragStartDayPlan = useCallback((p, e) => {
        dragged.current = p;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(p.id));
    }, []);
    const onDropDay = useCallback((day, e) => {
        e.preventDefault();
        const p = dragged.current;
        dragged.current = null;
        if (!p)
            return;
        const date = dayKey(day);
        if (p.date === date)
            return;
        void (async () => {
            try {
                await update.mutateAsync({ id: p.id, set: { date } });
                await queryClient.invalidateQueries({ queryKey: ["day-plans"] });
            }
            catch {
                toast.error("Could not move the plan");
            }
        })();
    }, [update, queryClient]);
    const value = useMemo(() => ({ onDragStartDayPlan, onDropDay }), [onDragStartDayPlan, onDropDay]);
    return (_jsx(DayPlanDndContext.Provider, { value: value, children: children }));
}
export function useDayPlanDnd() {
    return useContext(DayPlanDndContext);
}
// Plain helpers (not hooks) so they can be used inside `.map` day loops.
export function dayDropProps(dnd, day) {
    if (!dnd)
        return {};
    return {
        onDragOver: (e) => e.preventDefault(),
        onDrop: (e) => dnd.onDropDay(day, e),
    };
}
export function dayPlanDragProps(dnd, p) {
    if (!dnd)
        return {};
    return {
        draggable: true,
        onDragStart: (e) => dnd.onDragStartDayPlan(p, e),
    };
}
