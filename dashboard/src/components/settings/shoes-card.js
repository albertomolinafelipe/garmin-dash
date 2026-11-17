import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Archive, ArchiveRestore, ChevronDown, Clock, Footprints, Mountain, Plus, Route, Trash2, } from "lucide-react";
import { toast } from "sonner";
import { SegmentedField, cap } from "@/components/annotations/fields";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger, } from "@/components/ui/collapsible";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { categoryColor, categoryIcon } from "@/lib/activity-types";
import { lifetimeElevationM, lifetimeHours, lifetimeKm, SHOE_SPORTS, useDeleteShoe, useInsertShoe, useShoes, useUpdateShoe, wearsByDistance, } from "@/lib/shoes";
import { cn } from "@/lib/utils";
// Most-used first: km for distance sports, hours for climbing.
function wear(shoe) {
    return wearsByDistance(shoe.sport) ? lifetimeKm(shoe) : lifetimeHours(shoe);
}
function ShoeThumb({ src, className }) {
    return (_jsx("div", { className: cn("flex shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white", className), children: src ? (
        // biome-ignore lint/a11y/useAltText: decorative shoe thumbnail
        _jsx("img", { src: src, alt: "", className: "size-full object-contain" })) : (_jsx(Footprints, { className: "size-1/2 text-neutral-400" })) }));
}
// One dialog for both adding (shoe undefined) and editing an existing shoe.
function ShoeDialog({ shoe, defaultSport, open, onOpenChange, }) {
    const queryClient = useQueryClient();
    const insert = useInsertShoe();
    const update = useUpdateShoe();
    const pending = insert.isPending || update.isPending;
    const [name, setName] = useState("");
    const [sport, setSport] = useState(defaultSport);
    const [imageUrl, setImageUrl] = useState("");
    const [startingKm, setStartingKm] = useState(null);
    // Reload the form each time the dialog opens, so a cancelled edit is dropped.
    useEffect(() => {
        if (!open)
            return;
        setName(shoe?.name ?? "");
        setSport(shoe?.sport ?? defaultSport);
        setImageUrl(shoe?.image_url ?? "");
        const km = Number(shoe?.starting_km ?? 0);
        setStartingKm(km > 0 ? km : null);
    }, [open, shoe, defaultSport]);
    const valid = name.trim() !== "";
    const submit = async () => {
        if (!valid || pending)
            return;
        const object = {
            name: name.trim(),
            sport,
            image_url: imageUrl.trim() || null,
            starting_km: wearsByDistance(sport) ? (startingKm ?? 0) : 0,
        };
        try {
            if (shoe)
                await update.mutateAsync({ id: shoe.id, set: object });
            else
                await insert.mutateAsync(object);
            await queryClient.invalidateQueries({ queryKey: ["shoes"] });
            onOpenChange(false);
        }
        catch {
            toast.error(shoe ? "Could not save the shoe" : "Could not add the shoe");
        }
    };
    return (_jsx(Dialog, { open: open, onOpenChange: onOpenChange, children: _jsxs(DialogContent, { className: "sm:max-w-md", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: shoe ? "Edit shoe" : "New shoe" }), _jsx(DialogDescription, { children: wearsByDistance(sport)
                                ? "Starting km seeds distance covered before importing."
                                : "Climbing shoes are tracked by hours used." })] }), _jsxs("form", { className: "space-y-5", onSubmit: (event) => {
                        event.preventDefault();
                        void submit();
                    }, children: [_jsx(SegmentedField, { label: "Sport", value: sport, onChange: (next) => {
                                if (next)
                                    setSport(next);
                            }, options: SHOE_SPORTS.map((value) => ({
                                value,
                                label: cap(value),
                                icon: categoryIcon[value],
                            })) }), _jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "shoe-name", children: "Name" }), _jsx(Input, { id: "shoe-name", value: name, placeholder: "e.g. Saucony Peregrine 14", disabled: pending, autoFocus: true, onChange: (event) => setName(event.target.value) })] }), _jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "shoe-image", children: "Image URL" }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Input, { id: "shoe-image", value: imageUrl, placeholder: "https://\u2026", disabled: pending, onChange: (event) => setImageUrl(event.target.value) }), _jsx(ShoeThumb, { src: imageUrl.trim(), className: "size-12" })] })] }), wearsByDistance(sport) && (_jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "shoe-starting-km", children: "Starting km" }), _jsx(NumberInput, { id: "shoe-starting-km", nonNegative: true, value: startingKm, placeholder: "0", disabled: pending, onChange: setStartingKm })] })), _jsx(DialogFooter, { children: _jsx(Button, { type: "submit", disabled: !valid || pending, children: pending ? "Saving…" : shoe ? "Save" : "Add shoe" }) })] })] }) }));
}
function ShoeRow({ shoe, onEdit }) {
    const queryClient = useQueryClient();
    const remove = useDeleteShoe();
    const update = useUpdateShoe();
    const count = shoe.activities_aggregate.aggregate?.count ?? 0;
    const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });
    // Distance and climb only mean something for distance sports; time always does.
    const byDistance = wearsByDistance(shoe.sport);
    const elevation = lifetimeElevationM(shoe);
    const stats = [
        ...(byDistance
            ? [{ icon: Route, label: "Distance", value: `${number.format(lifetimeKm(shoe))} km` }]
            : []),
        { icon: Clock, label: "Time", value: `${number.format(lifetimeHours(shoe))} h` },
        ...(byDistance && elevation > 0
            ? [{ icon: Mountain, label: "Elevation gain", value: `${number.format(elevation)} m` }]
            : []),
    ];
    const deleteShoe = async () => {
        try {
            await remove.mutateAsync(shoe.id);
            await queryClient.invalidateQueries({ queryKey: ["shoes"] });
        }
        catch {
            toast.error("Could not delete the shoe");
        }
    };
    const toggleArchived = async () => {
        try {
            await update.mutateAsync({
                id: shoe.id,
                set: { archived: !shoe.archived },
            });
            await queryClient.invalidateQueries({ queryKey: ["shoes"] });
        }
        catch {
            toast.error(shoe.archived ? "Could not restore the shoe" : "Could not archive the shoe");
        }
    };
    return (_jsxs("div", { className: cn("hover:bg-muted/40 group flex items-center gap-1 pr-1 pl-2", shoe.archived && "text-muted-foreground"), children: [_jsxs("button", { type: "button", onClick: onEdit, "aria-label": `Edit ${shoe.name}`, className: "flex min-w-0 flex-1 items-center gap-3 py-2 text-left", children: [_jsx(ShoeThumb, { src: shoe.image_url ?? "", className: cn("size-16", shoe.archived && "opacity-50 grayscale") }), _jsxs("span", { className: "flex min-w-0 flex-col gap-1", children: [_jsx("span", { className: "text-sm leading-tight font-medium break-words", children: shoe.name }), _jsx("span", { className: "text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums", children: stats.map(({ icon: Icon, label, value }) => (_jsxs("span", { className: "flex items-center gap-1", title: label, children: [_jsx(Icon, { className: "size-3", "aria-hidden": true }), _jsxs("span", { className: "sr-only", children: [label, ": "] }), value] }, label))) }), _jsxs("span", { className: "text-muted-foreground text-[11px]", children: [count, " ", count === 1 ? "activity" : "activities"] })] })] }), _jsx(Button, { variant: "ghost", size: "icon", "aria-label": `${shoe.archived ? "Restore" : "Archive"} ${shoe.name}`, title: shoe.archived ? "Restore" : "Archive", disabled: update.isPending, onClick: () => void toggleArchived(), className: "text-muted-foreground hover:text-foreground size-6 shrink-0 sm:opacity-0 sm:group-hover:opacity-100", children: shoe.archived ? (_jsx(ArchiveRestore, { className: "size-3" })) : (_jsx(Archive, { className: "size-3" })) }), _jsxs(AlertDialog, { children: [_jsx(AlertDialogTrigger, { asChild: true, children: _jsx(Button, { variant: "ghost", size: "icon", "aria-label": `Delete ${shoe.name}`, className: "text-muted-foreground hover:text-destructive size-6 shrink-0 sm:opacity-0 sm:group-hover:opacity-100", children: _jsx(Trash2, { className: "size-3" }) }) }), _jsxs(AlertDialogContent, { children: [_jsxs(AlertDialogHeader, { children: [_jsxs(AlertDialogTitle, { children: ["Delete ", shoe.name, "?"] }), _jsx(AlertDialogDescription, { children: "Activities logged in this shoe keep their record but lose the link." })] }), _jsxs(AlertDialogFooter, { children: [_jsx(AlertDialogCancel, { children: "Cancel" }), _jsx(AlertDialogAction, { onClick: () => void deleteShoe(), children: "Delete" })] })] })] })] }));
}
export function ShoesCard() {
    const shoes = useShoes();
    const [dialog, setDialog] = useState({ open: false, sport: "running" });
    const all = shoes.data?.shoes ?? [];
    const section = (sport, className, listClass) => {
        const Icon = categoryIcon[sport];
        const sorted = all
            .filter((shoe) => shoe.sport === sport)
            .sort((a, b) => wear(b) - wear(a));
        const active = sorted.filter((shoe) => !shoe.archived);
        const archived = sorted.filter((shoe) => shoe.archived);
        const list = (rows) => (_jsx("div", { className: cn("grid divide-y rounded-md border sm:gap-x-2", listClass), children: rows.map((shoe) => (_jsx(ShoeRow, { shoe: shoe, onEdit: () => setDialog({ open: true, shoe, sport: shoe.sport }) }, String(shoe.id)))) }));
        return (_jsxs("section", { className: cn("space-y-1.5", className), children: [_jsxs("h3", { className: "text-muted-foreground flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase", children: [_jsx(Icon, { className: "size-3.5", style: { color: categoryColor[sport] } }), cap(sport)] }), active.length === 0 ? (_jsxs("p", { className: "text-muted-foreground rounded-md border border-dashed py-3 text-center text-xs", children: ["No ", sport, " shoes."] })) : (list(active)), archived.length > 0 && (_jsxs(Collapsible, { className: "group/archived space-y-1.5", children: [_jsx(CollapsibleTrigger, { asChild: true, children: _jsxs(Button, { variant: "ghost", size: "sm", className: "text-muted-foreground h-7 w-full justify-between px-2 text-xs", children: ["Archived \u00B7 ", archived.length, _jsx(ChevronDown, { className: "size-4 transition-transform group-data-[state=open]/archived:rotate-180" })] }) }), _jsx(CollapsibleContent, { children: list(archived) })] }))] }));
    };
    return (_jsxs(Card, { children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { children: "Shoes" }), _jsx(CardAction, { children: _jsxs(Button, { variant: "outline", size: "sm", onClick: () => setDialog({ open: true, sport: "running" }), children: [_jsx(Plus, {}), "New shoe"] }) })] }), _jsxs(CardContent, { className: "px-3", children: [shoes.isLoading ? (_jsx("p", { className: "text-muted-foreground text-sm", children: "Loading shoes\u2026" })) : shoes.isError ? (_jsx("p", { className: "text-destructive text-sm", children: "Could not load shoes." })) : (
                    // Running on the left; climbing and skiing stacked on the right.
                    _jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [section("running"), _jsxs("div", { className: "space-y-4", children: [section("climbing"), section("skiing")] })] })), _jsx(ShoeDialog, { shoe: dialog.shoe, defaultSport: dialog.sport, open: dialog.open, onOpenChange: (open) => setDialog((prev) => ({ ...prev, open })) })] })] }));
}
