import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Check, ChevronDown, Footprints } from "lucide-react";
import { lifetimeHours, lifetimeKm, shoeSportFor, useShoes, wearsByDistance, } from "@/lib/shoes";
import { cn } from "@/lib/utils";
import { Field } from "./fields";
function Thumb({ shoe, className }) {
    return (_jsx("div", { className: cn("flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-white", className), children: shoe?.image_url ? (
        // biome-ignore lint/a11y/useAltText: decorative shoe thumbnail
        _jsx("img", { src: shoe.image_url, alt: "", className: "size-full object-contain" })) : (_jsx(Footprints, { className: "size-[50%] text-neutral-400" })) }));
}
function wearLabel(shoe) {
    return wearsByDistance(shoe.sport)
        ? `${lifetimeKm(shoe).toFixed(0)} km`
        : `${lifetimeHours(shoe).toFixed(0)} h`;
}
const id = (shoe) => String(shoe.id);
// Shoes for other sports sit behind a toggle, since picking
// one is rare (e.g. hiking in climbing approach shoes).
function OthersToggle({ count, open, onToggle, }) {
    if (count === 0)
        return null;
    return (_jsxs("button", { type: "button", onClick: onToggle, className: "text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs", children: [_jsx(ChevronDown, { className: cn("size-3", open && "rotate-180") }), open ? "Hide other shoes" : `Other shoes (${count})`] }));
}
// Gallery: every shoe as a picture card; click to select, click again to clear.
function GalleryPicker({ shoes, others, selected, onPick }) {
    const [showOthers, setShowOthers] = useState(false);
    const list = showOthers ? [...shoes, ...others] : shoes;
    return (_jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2", children: list.map((shoe) => {
                    const on = selected === id(shoe);
                    return (_jsxs("button", { type: "button", "aria-pressed": on, onClick: () => onPick(on ? "" : id(shoe)), className: cn("relative flex flex-col overflow-hidden rounded-lg border text-left transition", on
                            ? "border-primary ring-primary ring-2"
                            : "hover:border-foreground/30 opacity-80 hover:opacity-100"), children: [_jsx(Thumb, { shoe: shoe, className: cn("aspect-[4/3] w-full rounded-none p-1.5", shoe.archived && "grayscale") }), _jsxs("div", { className: "px-2 py-1.5", children: [_jsx("div", { className: "text-xs leading-tight font-medium", children: shoe.name }), _jsxs("div", { className: "text-muted-foreground text-[11px] tabular-nums", children: [wearLabel(shoe), shoe.archived && " · archived"] })] }), on && (_jsx(Check, { className: "bg-primary text-primary-foreground absolute top-1.5 right-1.5 size-5 rounded-full p-0.5" }))] }, id(shoe)));
                }) }), _jsx(OthersToggle, { count: others.length, open: showOthers, onToggle: () => setShowOthers((v) => !v) })] }));
}
// Shoe picker for an activity. Keeps a local selection so the choice shows
// immediately, independent of when the activity query refetches it.
export function ShoeField({ activity, sport, onSave, required = false, }) {
    const shoes = useShoes();
    const [selected, setSelected] = useState(activity.shoe_id == null ? "" : String(activity.shoe_id));
    useEffect(() => {
        setSelected(activity.shoe_id == null ? "" : String(activity.shoe_id));
    }, [activity.shoe_id]);
    const all = shoes.data?.shoes ?? [];
    const preferred = sport ? shoeSportFor(sport) : null;
    const byWear = (a, b) => lifetimeKm(b) - lifetimeKm(a);
    // Archived shoes always go behind "Other shoes", even for their own sport.
    const isMine = (shoe) => !shoe.archived && (!preferred || shoe.sport === preferred);
    const mine = all.filter(isMine).sort(byWear);
    const others = all
        .filter((shoe) => !isMine(shoe))
        .sort((a, b) => Number(a.archived) - Number(b.archived) || byWear(a, b));
    const pick = (next) => {
        setSelected(next);
        void onSave({ shoe_id: next ? Number(next) : null });
    };
    return (_jsx(Field, { label: "Shoe", error: required && !selected ? "Pick the shoe you used." : undefined, children: all.length === 0 ? (_jsx("p", { className: "text-muted-foreground text-xs", children: "No shoes \u2014 add one in Settings." })) : (_jsx(GalleryPicker, { shoes: mine, others: others, selected: selected, onPick: pick })) }));
}
