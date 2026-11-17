import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { CLIMBING_FOCUS, CLIMBING_SUBTYPES, SCALE_OPTIONS, } from "@/lib/activity-types";
import { NumberInput } from "@/components/ui/number-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Field, SegmentedField, cap } from "./fields";
export function ClimbingAnnotation({ activity, onSave }) {
    const [notes, setNotes] = useState(activity.notes ?? "");
    const [tries, setTries] = useState(activity.hard_tries);
    const notesDirty = useRef(false);
    const triesDirty = useRef(false);
    useEffect(() => {
        if (!notesDirty.current)
            setNotes(activity.notes ?? "");
        if (!triesDirty.current)
            setTries(activity.hard_tries);
    }, [activity.id, activity.notes, activity.hard_tries]);
    const scale = (label, field, value) => (_jsx(SegmentedField, { label: label, value: value?.toString() ?? "", onChange: (next) => {
            if (next)
                void onSave({ [field]: Number(next) });
        }, options: SCALE_OPTIONS.map((option) => ({
            value: option.value,
            label: option.label,
            ariaLabel: `${label} ${option.label}`,
        })) }));
    return (_jsxs("div", { className: "space-y-3", children: [_jsx(SegmentedField, { label: "Climbing type", value: activity.subtype ?? "", onChange: (value) => {
                    if (value)
                        void onSave({ subtype: value });
                }, options: CLIMBING_SUBTYPES.map((value) => ({
                    value,
                    label: cap(value),
                })), error: activity.subtype ? undefined : "Climbing type is required." }), scale("Feel", "feeling", activity.feeling), scale("Intensity", "effort", activity.effort), _jsx(Field, { label: "Focus", error: activity.focus ? undefined : "Focus is required.", children: _jsxs(Select, { value: activity.focus ?? "", onValueChange: (value) => void onSave({ focus: value }), children: [_jsx(SelectTrigger, { "aria-label": "Focus", className: "w-full", children: _jsx(SelectValue, { placeholder: "Choose focus" }) }), _jsx(SelectContent, { children: CLIMBING_FOCUS.map((option) => (_jsx(SelectItem, { value: option.value, children: option.label }, option.value))) })] }) }), _jsx(Field, { label: "Hard tries", children: _jsx(NumberInput, { "aria-label": "Hard tries", className: "w-24", integer: true, nonNegative: true, value: tries, onChange: (value) => {
                        triesDirty.current = true;
                        setTries(value);
                    }, onBlur: async () => {
                        if (!triesDirty.current)
                            return;
                        const ok = await onSave({ hard_tries: tries });
                        if (ok !== false)
                            triesDirty.current = false;
                    } }) }), _jsx(Field, { label: "Notes", children: _jsx(Textarea, { placeholder: "Sends, projects, how it felt\u2026", value: notes, onChange: (event) => {
                        notesDirty.current = true;
                        setNotes(event.target.value);
                    }, onBlur: async () => {
                        if (!notesDirty.current)
                            return;
                        const ok = await onSave({ notes: notes || null });
                        if (ok !== false)
                            notesDirty.current = false;
                    } }) })] }));
}
