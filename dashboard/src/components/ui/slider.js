import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";
function Slider({ className, ...props }) {
    const thumbs = Array.isArray(props.value ?? props.defaultValue)
        ? (props.value ?? props.defaultValue ?? []).length
        : 1;
    return (_jsxs(SliderPrimitive.Root, { "data-slot": "slider", className: cn("relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50", className), ...props, children: [_jsx(SliderPrimitive.Track, { "data-slot": "slider-track", className: "bg-muted relative h-1.5 w-full grow overflow-hidden rounded-full", children: _jsx(SliderPrimitive.Range, { "data-slot": "slider-range", className: "bg-primary absolute h-full" }) }), Array.from({ length: thumbs }, (_, i) => (_jsx(SliderPrimitive.Thumb, { "data-slot": "slider-thumb", className: "border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none" }, i)))] }));
}
export { Slider };
