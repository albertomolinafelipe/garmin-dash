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
const toDate = (value) => value ? new Date(`${value}T00:00:00`) : undefined;
export function DateRangePicker({ from, to, onChange, id, placeholder = "Any date", className, }) {
    const [open, setOpen] = useState(false);
    const selected = from
        ? { from: toDate(from), to: toDate(to) }
        : undefined;
    const label = from
        ? `${format(toDate(from), "d MMM yyyy")} – ${to ? format(toDate(to), "d MMM yyyy") : "…"}`
        : placeholder;
    return (_jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { id: id, type: "button", variant: "outline", className: cn("justify-start font-normal", !from && "text-muted-foreground", className), children: [_jsx(CalendarIcon, { size: 16 }), label] }) }), _jsx(PopoverContent, { className: "w-auto p-0", align: "start", children: _jsx(Calendar, { mode: "range", numberOfMonths: 2, defaultMonth: toDate(from), selected: selected, onSelect: (range) => onChange({
                        from: range?.from ? dayKey(range.from) : "",
                        to: range?.to ? dayKey(range.to) : "",
                    }) }) })] }));
}
