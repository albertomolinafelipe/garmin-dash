import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { CAFFEINE_OPTIONS, SCALE_OPTIONS, WEATHER_OPTIONS, needsSubtype, terrainOptions, } from "@/lib/activity-types";
import { TagsInput } from "@/components/ui/tags-input";
import { Textarea } from "@/components/ui/textarea";
import { Field, SegmentedField, cap } from "./fields";
export function RunningAnnotation({ activity, onSave, foodOptions = [], }) {
    const [notes, setNotes] = useState(activity.notes ?? "");
    const dirty = useRef(false);
    useEffect(() => {
        if (!dirty.current)
            setNotes(activity.notes ?? "");
    }, [activity.id, activity.notes]);
    const scale = (label, field, value) => (_jsx(SegmentedField, { label: label, value: value?.toString() ?? "", onChange: (next) => {
            if (next)
                void onSave({ [field]: Number(next) });
        }, options: SCALE_OPTIONS.map((option) => ({
            value: option.value,
            label: option.label,
            ariaLabel: `${label} ${option.label}`,
        })) }));
    return (_jsxs("div", { className: "grid gap-x-8 gap-y-3 sm:grid-cols-2", children: [_jsxs("div", { className: "space-y-3", children: [scale("Feel", "feeling", activity.feeling), scale("Intensity", "effort", activity.effort), _jsx(SegmentedField, { label: "Terrain", value: activity.subtype ?? "", onChange: (value) => {
                            if (value)
                                void onSave({ subtype: value });
                        }, options: terrainOptions(activity.activity_type).map((option) => ({
                            value: option.value,
                            label: option.label,
                            disabled: option.disabled,
                        })), error: needsSubtype(activity.activity_type, activity.subtype)
                            ? "Choose a valid terrain."
                            : undefined }), _jsx(SegmentedField, { label: "Caffeine", value: activity.caffeine ?? "", onChange: (value) => {
                            if (value)
                                void onSave({ caffeine: value });
                        }, options: CAFFEINE_OPTIONS.map((value) => ({
                            value,
                            label: cap(value),
                        })) }), _jsx(SegmentedField, { label: "Weather", value: activity.weather ?? "", onChange: (value) => void onSave({ weather: value || null }), options: WEATHER_OPTIONS.map(({ value, label, icon }) => ({
                            value,
                            ariaLabel: label,
                            icon,
                        })) })] }), _jsxs("div", { className: "space-y-3", children: [_jsx(Field, { label: "Food during", inline: true, children: _jsx(TagsInput, { "aria-label": "Add food during", value: activity.food_during ?? [], suggestions: foodOptions, onChange: (value) => void onSave({ food_during: value }) }) }), _jsx(Field, { label: "Food after", inline: true, children: _jsx(TagsInput, { "aria-label": "Add food after", value: activity.food_after ?? [], suggestions: foodOptions, onChange: (value) => void onSave({ food_after: value }) }) }), _jsx(Field, { label: "Notes", children: _jsx(Textarea, { placeholder: "How did it go? Anything worth remembering\u2026", value: notes, onChange: (event) => {
                                dirty.current = true;
                                setNotes(event.target.value);
                            }, onBlur: async () => {
                                if (!dirty.current)
                                    return;
                                const ok = await onSave({ notes: notes || null });
                                if (ok !== false)
                                    dirty.current = false;
                            } }) })] })] }));
}
