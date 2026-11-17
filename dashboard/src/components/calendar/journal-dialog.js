import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useDeleteJournalEntryMutation, useInsertJournalEntryMutation, useJournalKindsQuery, useUpdateJournalEntryMutation, } from "@/graphql/hooks";
import { dayKey } from "@/lib/format";
import { journalIcon, kindOf, SEVERITY_MAX, SEVERITY_MIN } from "@/lib/journal";
const DEFAULT_KIND = "feeling";
export function JournalDialog({ target, onClose, }) {
    const queryClient = useQueryClient();
    const insert = useInsertJournalEntryMutation();
    const update = useUpdateJournalEntryMutation();
    const remove = useDeleteJournalEntryMutation();
    const { data: kinds } = useJournalKindsQuery();
    const editing = target?.entry;
    const [kind, setKind] = useState(DEFAULT_KIND);
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [title, setTitle] = useState("");
    const [note, setNote] = useState("");
    const [severity, setSeverity] = useState("");
    // Seed the form whenever the dialog opens on a different target. A new entry
    // starts as the dragged range, or as the single day that was clicked, which
    // the range picker can then be adjusted from.
    useEffect(() => {
        if (!target)
            return;
        const entry = target.entry;
        const day = dayKey(target.day);
        setKind(entry?.kind ?? DEFAULT_KIND);
        setFrom(entry?.start_date ?? target.range?.from ?? day);
        setTo(entry?.end_date ?? target.range?.to ?? (entry ? "" : day));
        setTitle(entry?.title ?? "");
        setNote(entry?.note ?? "");
        setSeverity(entry?.severity ? String(entry.severity) : "");
    }, [target]);
    const selectedKind = kindOf(kinds, kind);
    const KindIcon = journalIcon(selectedKind.icon);
    const busy = insert.isPending || update.isPending || remove.isPending;
    const canSave = Boolean(title.trim()) && Boolean(from) && !busy;
    const invalidate = () => queryClient.invalidateQueries({ queryKey: ["journal-entries"] });
    const save = async () => {
        if (!target || !canSave)
            return;
        const fields = {
            kind,
            start_date: from,
            // An open end is meaningful, not missing: the trip or injury is ongoing.
            end_date: to || null,
            title: title.trim(),
            note: note.trim() || null,
            // Severity is dropped when switching to a kind that doesn't use it, so a
            // stale 4 can't linger invisibly on a trip.
            severity: selectedKind.has_severity && severity ? Number(severity) : null,
        };
        try {
            if (editing) {
                await update.mutateAsync({ id: editing.id, set: fields });
            }
            else {
                await insert.mutateAsync({ object: fields });
            }
            await invalidate();
            onClose();
        }
        catch {
            toast.error(editing ? "Could not save the entry" : "Could not add the entry");
        }
    };
    const destroy = async () => {
        if (!editing || busy)
            return;
        try {
            await remove.mutateAsync({ id: editing.id });
            await invalidate();
            onClose();
        }
        catch {
            toast.error("Could not delete the entry");
        }
    };
    return (_jsx(Dialog, { open: target !== null, onOpenChange: (open) => !open && onClose(), children: _jsxs(DialogContent, { className: "sm:max-w-lg", "aria-describedby": undefined, children: [_jsx(DialogHeader, { children: _jsx(DialogTitle, { children: editing ? "Edit entry" : "Add entry" }) }), _jsxs("div", { className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { children: "Kind" }), _jsxs(Select, { value: kind, onValueChange: setKind, children: [_jsx(SelectTrigger, { className: "w-full", children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(KindIcon, { size: 16, style: { color: selectedKind.color } }), selectedKind.label] }) }), _jsx(SelectContent, { children: (kinds ?? []).map((k) => {
                                                const Icon = journalIcon(k.icon);
                                                return (_jsx(SelectItem, { value: k.value, children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Icon, { size: 16, style: { color: k.color } }), k.label] }) }, k.value));
                                            }) })] })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "journal-range", children: "Dates" }), _jsx(DateRangePicker, { id: "journal-range", from: from, to: to, className: "w-full", onChange: (range) => {
                                        setFrom(range.from);
                                        setTo(range.to);
                                    } })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "journal-title", children: "Title" }), _jsx(Input, { id: "journal-title", autoFocus: true, value: title, onChange: (event) => setTitle(event.target.value) })] }), selectedKind.has_severity ? (_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { children: "Severity" }), _jsx(ToggleGroup, { type: "single", variant: "outline", value: severity, onValueChange: setSeverity, children: Array.from({ length: SEVERITY_MAX - SEVERITY_MIN + 1 }, (_, i) => String(i + SEVERITY_MIN)).map((value) => (_jsx(ToggleGroupItem, { value: value, "aria-label": `Severity ${value}`, children: value }, value))) })] })) : null, _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "journal-note", children: "Note" }), _jsx(Textarea, { id: "journal-note", rows: 3, value: note, onChange: (event) => setNote(event.target.value) })] })] }), _jsxs(DialogFooter, { children: [editing ? (_jsx(Button, { variant: "ghost", className: "text-destructive sm:mr-auto", disabled: busy, onClick: () => void destroy(), children: "Delete" })) : null, _jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }), _jsx(Button, { disabled: !canSave, onClick: () => void save(), children: busy ? "Saving…" : editing ? "Save" : "Add entry" })] })] }) }));
}
