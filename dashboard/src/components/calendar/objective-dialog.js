import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { Select, SelectContent, SelectItem, SelectTrigger, } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { useDeleteWeekObjectiveMutation, useInsertWeekObjectiveMutation, useSportsQuery, useUpdateWeekObjectiveMutation, } from "@/graphql/hooks";
import { ALL_SPORTS, METRIC_META, METRICS, sportIcon, } from "@/lib/plans";
// A measurable weekly target. ALL_SPORTS stores NULL, meaning the objective
// spans every sport.
export function ObjectiveDialog({ target: dialogTarget, onClose, }) {
    const queryClient = useQueryClient();
    const insert = useInsertWeekObjectiveMutation();
    const update = useUpdateWeekObjectiveMutation();
    const remove = useDeleteWeekObjectiveMutation();
    const { data: sports } = useSportsQuery();
    const editing = dialogTarget?.objective;
    const [sport, setSport] = useState(ALL_SPORTS);
    const [metric, setMetric] = useState(METRICS[0]);
    const [target, setTarget] = useState(null);
    const meta = METRIC_META[metric];
    const SportIcon = sportIcon(sport === ALL_SPORTS ? null : sport);
    const sportLabel = sports?.find((s) => s.value === sport)?.label ?? "All sports";
    const busy = insert.isPending || update.isPending || remove.isPending;
    const saveLabel = editing ? "Save" : "Add objective";
    // Seed the form whenever the dialog opens on a different target. Stored targets
    // are in base units, so convert back to the unit the form edits in.
    useEffect(() => {
        if (!dialogTarget)
            return;
        const o = dialogTarget.objective;
        setSport(o?.sport ?? ALL_SPORTS);
        setMetric(o?.metric ?? METRICS[0]);
        setTarget(o ? METRIC_META[o.metric].fromBase(Number(o.target)) : null);
    }, [dialogTarget]);
    const save = async () => {
        if (!dialogTarget || target === null || busy)
            return;
        const fields = {
            sport: sport === ALL_SPORTS ? null : sport,
            metric,
            target: meta.toBase(target),
        };
        try {
            if (editing) {
                await update.mutateAsync({ id: editing.id, set: fields });
            }
            else {
                await insert.mutateAsync({
                    object: { week: dialogTarget.week, ...fields },
                });
            }
            await queryClient.invalidateQueries({ queryKey: ["week-objectives"] });
            onClose();
        }
        catch {
            toast.error("Could not save the objective");
        }
    };
    const destroy = async () => {
        if (!editing || busy)
            return;
        try {
            await remove.mutateAsync({ id: editing.id });
            await queryClient.invalidateQueries({ queryKey: ["week-objectives"] });
            onClose();
        }
        catch {
            toast.error("Could not delete the objective");
        }
    };
    return (_jsx(Dialog, { open: dialogTarget !== null, onOpenChange: (open) => !open && onClose(), children: _jsxs(DialogContent, { className: "sm:max-w-md", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: editing ? "Edit objective" : "Add objective" }), _jsx(DialogDescription, { children: dialogTarget
                                ? `Weekly target for ${dialogTarget.week}`
                                : "Select a week" })] }), _jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { children: "Sport" }), _jsxs(Select, { value: sport, onValueChange: setSport, children: [_jsx(SelectTrigger, { className: "w-full", children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(SportIcon, { className: "size-4" }), sportLabel] }) }), _jsxs(SelectContent, { children: [_jsx(SelectItem, { value: ALL_SPORTS, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(SportIcon, { className: "size-4" }), "All sports"] }) }), (sports ?? []).map((s) => {
                                                    const Icon = sportIcon(s.value);
                                                    return (_jsx(SelectItem, { value: s.value, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { className: "size-4" }), s.label] }) }, s.value));
                                                })] })] })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { children: "Metric" }), _jsxs(Select, { value: metric, onValueChange: setMetric, children: [_jsx(SelectTrigger, { className: "w-full", children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(meta.icon, { className: "size-4" }), meta.label] }) }), _jsx(SelectContent, { children: METRICS.map((value) => {
                                                const Icon = METRIC_META[value].icon;
                                                return (_jsx(SelectItem, { value: value, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { className: "size-4" }), METRIC_META[value].label] }) }, value));
                                            }) })] })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "objective-target", children: "Target" }), _jsxs("div", { className: "relative", children: [_jsx(NumberInput, { id: "objective-target", nonNegative: true, value: target, placeholder: "0", className: "pr-10", onChange: setTarget, onKeyDown: (event) => {
                                                if (event.key === "Enter")
                                                    void save();
                                            } }), meta.inputUnit ? (_jsx("span", { className: "text-muted-foreground pointer-events-none absolute inset-y-0 right-2 flex items-center text-xs", children: meta.inputUnit })) : null] })] })] }), _jsxs(DialogFooter, { children: [editing ? (_jsx(Button, { variant: "ghost", className: "text-destructive sm:mr-auto", disabled: busy, onClick: () => void destroy(), children: "Delete" })) : null, _jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }), _jsx(Button, { disabled: target === null || busy, onClick: () => void save(), children: busy ? "Saving…" : saveLabel })] })] }) }));
}
