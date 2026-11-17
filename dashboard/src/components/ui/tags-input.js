import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandItem, CommandList, } from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Popover, PopoverAnchor, PopoverContent, } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
function TagsInput({ value, onChange, suggestions = [], placeholder, disabled, className, "aria-label": ariaLabel = "Add tag", }) {
    const [inputValue, setInputValue] = useState("");
    const [open, setOpen] = useState(false);
    const available = useMemo(() => suggestions.filter((suggestion) => !value.includes(suggestion) &&
        suggestion.toLowerCase().includes(inputValue.toLowerCase())), [inputValue, suggestions, value]);
    const add = (raw) => {
        const tag = raw.trim();
        if (!tag || value.includes(tag)) {
            return;
        }
        onChange([...value, tag]);
        setInputValue("");
        setOpen(false);
    };
    const remove = (tag) => onChange(value.filter((item) => item !== tag));
    const onKeyDown = (event) => {
        if (event.key === "Enter" && inputValue.trim()) {
            event.preventDefault();
            add(inputValue);
        }
        if (event.key === "Backspace" && !inputValue && value.length) {
            event.preventDefault();
            onChange(value.slice(0, -1));
        }
    };
    return (_jsxs("div", { "data-slot": "tags-input", className: cn("flex flex-wrap items-center gap-2", className), children: [value.map((tag) => (_jsxs(Badge, { variant: "secondary", className: "gap-1", children: [tag, _jsx("button", { type: "button", "aria-label": `Remove ${tag}`, className: "text-muted-foreground hover:text-foreground -mr-0.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", disabled: disabled, onClick: () => remove(tag), children: _jsx(X, { className: "size-3" }) })] }, tag))), _jsxs(Popover, { open: open && available.length > 0, onOpenChange: setOpen, children: [_jsx(PopoverAnchor, { asChild: true, children: _jsx(Input, { type: "text", "aria-label": ariaLabel, value: inputValue, disabled: disabled, placeholder: placeholder, className: "min-w-32 flex-1", onFocus: () => setOpen(true), onChange: (event) => {
                                setInputValue(event.target.value);
                                setOpen(true);
                            }, onKeyDown: onKeyDown }) }), _jsx(PopoverContent, { className: "w-[var(--radix-popover-trigger-width)] p-0", onOpenAutoFocus: (event) => event.preventDefault(), children: _jsx(Command, { children: _jsxs(CommandList, { children: [_jsx(CommandEmpty, { children: "No suggestions." }), available.map((suggestion) => (_jsx(CommandItem, { value: suggestion, onSelect: () => add(suggestion), children: suggestion }, suggestion)))] }) }) })] })] }));
}
export { TagsInput };
