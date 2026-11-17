import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
export function Field({ label, hint, error, inline, children, }) {
    if (inline) {
        return (_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: "text-muted-foreground w-20 shrink-0 text-[11px] font-semibold tracking-wide uppercase", children: label }), _jsx("div", { className: "min-w-0 flex-1", children: children })] }));
    }
    return (_jsxs("div", { className: "space-y-1.5", children: [_jsx("div", { className: "text-muted-foreground text-[11px] font-semibold tracking-wide uppercase", children: label }), children, error ? (_jsx("p", { role: "alert", className: "text-destructive text-xs", children: error })) : null, !error && hint ? (_jsx("p", { className: "text-muted-foreground text-xs", children: hint })) : null] }));
}
// Inline row: uppercase label on the left, a connected button group on the right.
export function SegmentedField({ label, options, value, onChange, hint, error, }) {
    return (_jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5", children: [_jsx("span", { className: "text-muted-foreground w-20 shrink-0 text-[11px] font-semibold tracking-wide uppercase", children: label }), _jsx(ToggleGroup, { type: "single", variant: "outline", size: "sm", value: value, onValueChange: onChange, className: "flex-wrap", children: options.map((option) => {
                            const Icon = option.icon;
                            return (_jsxs(ToggleGroupItem, { value: option.value, disabled: option.disabled, "aria-label": option.ariaLabel, children: [Icon ? _jsx(Icon, { className: "size-3.5" }) : null, option.label] }, option.value));
                        }) })] }), error ? (_jsx("p", { role: "alert", className: "text-destructive text-xs", children: error })) : null, !error && hint ? (_jsx("p", { className: "text-muted-foreground text-xs", children: hint })) : null] }));
}
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
