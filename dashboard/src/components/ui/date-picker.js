import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { format } from "date-fns";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger, } from "@/components/ui/popover";
import { iconifyIcon } from "@/lib/activity-types";
import { dayKey } from "@/lib/format";
import { cn } from "@/lib/utils";
const CalendarIcon = iconifyIcon("mdi:calendar");
export function DatePicker({ value, onChange, id, disabled, placeholder = "Pick a date", }) {
    const [open, setOpen] = useState(false);
    const selected = value ? new Date(`${value}T00:00:00`) : undefined;
    return (_jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { id: id, type: "button", variant: "outline", disabled: disabled, className: cn("w-full justify-start font-normal", !value && "text-muted-foreground"), children: [_jsx(CalendarIcon, { className: "size-4" }), selected ? format(selected, "d MMM yyyy") : placeholder] }) }), _jsx(PopoverContent, { className: "w-auto p-0", align: "start", children: _jsx(Calendar, { mode: "single", defaultMonth: selected, selected: selected, onSelect: (date) => {
                        if (!date)
                            return;
                        onChange(dayKey(date));
                        setOpen(false);
                    } }) })] }));
}
