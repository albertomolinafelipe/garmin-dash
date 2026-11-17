import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useDeleteDayPlanMutation, useInsertDayPlanMutation, useSportsQuery, useUpdateDayPlanMutation, } from "@/graphql/hooks";
import { dayKey } from "@/lib/format";
import { ANY_SPORT, sportIcon } from "@/lib/plans";
export function DayPlanDialog({ target, onClose, }) {
    const queryClient = useQueryClient();
    const insert = useInsertDayPlanMutation();
    const update = useUpdateDayPlanMutation();
    const remove = useDeleteDayPlanMutation();
    const { data: sports } = useSportsQuery();
    const editing = target?.plan;
    const [sport, setSport] = useState(ANY_SPORT);
    const [note, setNote] = useState("");
    // Seed the form whenever the dialog opens on a different target.
    useEffect(() => {
        if (!target)
            return;
        setSport(target.plan?.sport ?? ANY_SPORT);
        setNote(target.plan?.note ?? "");
    }, [target]);
    const SportIcon = sportIcon(sport === ANY_SPORT ? null : sport);
    const sportLabel = sports?.find((s) => s.value === sport)?.label ?? "Any sport";
    const busy = insert.isPending || update.isPending || remove.isPending;
    const saveLabel = editing ? "Save" : "Add plan";
    const save = async () => {
        if (!target || !note.trim() || busy)
            return;
        const fields = {
            sport: sport === ANY_SPORT ? null : sport,
            note: note.trim(),
        };
        try {
            if (editing) {
                await update.mutateAsync({ id: editing.id, set: fields });
            }
            else {
                await insert.mutateAsync({
                    object: { date: dayKey(target.day), ...fields },
                });
            }
            await queryClient.invalidateQueries({ queryKey: ["day-plans"] });
            onClose();
        }
        catch {
            toast.error(editing ? "Could not save the plan" : "Could not add plan");
        }
    };
    const destroy = async () => {
        if (!editing || busy)
            return;
        try {
            await remove.mutateAsync({ id: editing.id });
            await queryClient.invalidateQueries({ queryKey: ["day-plans"] });
            onClose();
        }
        catch {
            toast.error("Could not delete the plan");
        }
    };
    return (_jsx(Dialog, { open: target !== null, onOpenChange: (open) => !open && onClose(), children: _jsxs(DialogContent, { className: "sm:max-w-md", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: editing ? "Edit plan" : "Add plan" }), _jsx(DialogDescription, { children: target
                                ? target.day.toLocaleDateString(undefined, {
                                    weekday: "long",
                                    month: "long",
                                    day: "numeric",
                                })
                                : "Select a calendar day" })] }), _jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { children: "Sport" }), _jsxs(Select, { value: sport, onValueChange: setSport, children: [_jsx(SelectTrigger, { className: "w-full", children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(SportIcon, { className: "size-4" }), sportLabel] }) }), _jsxs(SelectContent, { children: [_jsx(SelectItem, { value: ANY_SPORT, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(SportIcon, { className: "size-4" }), "Any sport"] }) }), (sports ?? []).map((s) => {
                                                    const Icon = sportIcon(s.value);
                                                    return (_jsx(SelectItem, { value: s.value, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { className: "size-4" }), s.label] }) }, s.value));
                                                })] })] })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "day-plan-note", children: "Note" }), _jsx(Textarea, { id: "day-plan-note", autoFocus: true, value: note, onChange: (event) => setNote(event.target.value), placeholder: "Easy run, 45 min zone 2" })] })] }), _jsxs(DialogFooter, { children: [editing ? (_jsx(Button, { variant: "ghost", className: "text-destructive sm:mr-auto", disabled: busy, onClick: () => void destroy(), children: "Delete" })) : null, _jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }), _jsx(Button, { disabled: !note.trim() || busy, onClick: () => void save(), children: busy ? "Saving…" : saveLabel })] })] }) }));
}
