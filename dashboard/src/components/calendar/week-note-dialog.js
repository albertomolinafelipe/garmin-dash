import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useDeleteWeekNoteMutation, useUpsertWeekNoteMutation, } from "@/graphql/hooks";
// One free-text note per ISO week, e.g. "recovery, focus on low intensity".
// Saving an emptied note deletes the row rather than storing a blank one.
export function WeekNoteDialog({ week, note, onClose, }) {
    const queryClient = useQueryClient();
    const upsert = useUpsertWeekNoteMutation();
    const remove = useDeleteWeekNoteMutation();
    const [draft, setDraft] = useState("");
    useEffect(() => {
        if (week)
            setDraft(note ?? "");
    }, [week, note]);
    const busy = upsert.isPending || remove.isPending;
    const existed = Boolean(note);
    const save = async () => {
        if (!week || busy)
            return;
        const text = draft.trim();
        if (!text && !existed) {
            onClose();
            return;
        }
        try {
            if (text) {
                await upsert.mutateAsync({ object: { week, note: text } });
            }
            else {
                await remove.mutateAsync({ week });
            }
            await queryClient.invalidateQueries({ queryKey: ["week-notes"] });
            onClose();
        }
        catch {
            toast.error("Could not save the week note");
        }
    };
    return (_jsx(Dialog, { open: week !== null, onOpenChange: (open) => !open && onClose(), children: _jsxs(DialogContent, { className: "sm:max-w-md", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: "Week note" }), _jsx(DialogDescription, { children: week ? `Focus for ${week}` : "Select a week" })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "week-note", children: "Note" }), _jsx(Textarea, { id: "week-note", autoFocus: true, rows: 5, value: draft, onChange: (event) => setDraft(event.target.value), placeholder: "Recovery week \u2014 focus on low intensity effort" })] }), _jsxs(DialogFooter, { children: [_jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }), _jsx(Button, { disabled: busy, onClick: () => void save(), children: busy ? "Saving…" : "Save" })] })] }) }));
}
