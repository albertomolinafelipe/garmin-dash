import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { lazy, Suspense, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ChevronDown, Map as MapIcon, Plus, Trash2, } from "lucide-react";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger, } from "@/components/ui/collapsible";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { TagsInput } from "@/components/ui/tags-input";
import { TimelineList } from "@/components/timeline-list";
import { ObjectivePlanner } from "@/components/settings/objective-planner";
import { ShoesCard } from "@/components/settings/shoes-card";
import { useActivities } from "@/lib/queries";
import { dayKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useDeleteExerciseMutation, useDeleteRaceMutation, useExercisesQuery, useInsertExerciseMutation, useInsertRaceMutation, useRacesQuery, useUpdateExerciseMutation, } from "@/graphql/hooks";
import { raceIcon as RaceIcon } from "@/lib/plans";
import { GapCurveCard } from "@/components/settings/gap-curve-card";
// Leaflet ships its own CSS bundle, so keep it out of the settings chunk.
const RacesMap = lazy(() => import("@/components/races-map").then((m) => ({ default: m.RacesMap })));
// --- Exercises ----------------------------------------------------------------
function exerciseError(error) {
    const message = error instanceof Error ? error.message.toLowerCase() : "";
    if (message.includes("unique") || message.includes("duplicate")) {
        return "An exercise with that name already exists";
    }
    return "Could not save the exercise";
}
function ExerciseRow({ exercise, pending, onPendingChange, }) {
    const queryClient = useQueryClient();
    const update = useUpdateExerciseMutation();
    const remove = useDeleteExerciseMutation();
    const [name, setName] = useState(exercise.name);
    const [categories, setCategories] = useState(exercise.categories ?? []);
    useEffect(() => {
        if (!update.isPending) {
            setName(exercise.name);
            setCategories(exercise.categories ?? []);
        }
    }, [exercise, update.isPending]);
    const runUpdate = async (set) => {
        onPendingChange(true);
        try {
            await update.mutateAsync({ id: exercise.id, set });
            await queryClient.invalidateQueries({ queryKey: ["exercises"] });
        }
        catch (error) {
            setName(exercise.name);
            setCategories(exercise.categories ?? []);
            toast.error(exerciseError(error));
        }
        finally {
            onPendingChange(false);
        }
    };
    const saveName = () => {
        const normalized = name.trim();
        if (!normalized)
            return setName(exercise.name);
        if (normalized !== exercise.name)
            void runUpdate({ name: normalized });
    };
    const saveCategories = (event) => {
        if (event.currentTarget.contains(event.relatedTarget))
            return;
        if (JSON.stringify(categories) !== JSON.stringify(exercise.categories ?? [])) {
            void runUpdate({ categories: categories ?? [] });
        }
    };
    const deleteExercise = async () => {
        onPendingChange(true);
        try {
            await remove.mutateAsync({ id: exercise.id });
            await queryClient.invalidateQueries({ queryKey: ["exercises"] });
        }
        catch (error) {
            toast.error(exerciseError(error));
        }
        finally {
            onPendingChange(false);
        }
    };
    return (_jsxs("div", { className: "hover:bg-muted/40 group flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center", children: [_jsx(Input, { "aria-label": `Name for ${exercise.name}`, value: name, disabled: pending, className: "border-transparent font-medium shadow-none focus-visible:border-input hover:border-input sm:w-52", onChange: (event) => setName(event.target.value), onBlur: saveName }), _jsx("fieldset", { className: "min-w-0 flex-1", disabled: pending, onBlur: saveCategories, children: _jsx(TagsInput, { "aria-label": `Categories for ${exercise.name}`, value: categories, onChange: setCategories, disabled: pending, placeholder: "Add category" }) }), _jsxs(AlertDialog, { children: [_jsx(AlertDialogTrigger, { asChild: true, children: _jsx(Button, { variant: "ghost", size: "icon", disabled: pending, "aria-label": `Delete ${exercise.name}`, className: "text-muted-foreground hover:text-destructive shrink-0 sm:opacity-0 sm:group-hover:opacity-100", children: _jsx(Trash2, { className: "size-4" }) }) }), _jsxs(AlertDialogContent, { children: [_jsxs(AlertDialogHeader, { children: [_jsxs(AlertDialogTitle, { children: ["Delete ", exercise.name, "?"] }), _jsx(AlertDialogDescription, { children: "This removes the exercise from the catalog." })] }), _jsxs(AlertDialogFooter, { children: [_jsx(AlertDialogCancel, { children: "Cancel" }), _jsx(AlertDialogAction, { onClick: () => void deleteExercise(), children: "Delete" })] })] })] })] }));
}
function ExercisesCard() {
    const queryClient = useQueryClient();
    const exercises = useExercisesQuery();
    const insert = useInsertExerciseMutation();
    const [name, setName] = useState("");
    const [categories, setCategories] = useState([]);
    const [rowPending, setRowPending] = useState(0);
    const pending = insert.isPending || rowPending > 0;
    const addExercise = async () => {
        const normalized = name.trim();
        if (!normalized || pending)
            return;
        try {
            await insert.mutateAsync({ name: normalized, categories: categories ?? [] });
            setName("");
            setCategories([]);
            await queryClient.invalidateQueries({ queryKey: ["exercises"] });
        }
        catch (error) {
            toast.error(exerciseError(error));
        }
    };
    const rows = exercises.data?.exercises ?? [];
    return (_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Exercise catalog" }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "bg-muted/30 flex flex-col gap-2 rounded-lg border border-dashed p-3 sm:flex-row sm:items-center", children: [_jsx(Input, { "aria-label": "New exercise name", value: name, disabled: pending, placeholder: "Exercise name", className: "sm:w-52", onChange: (event) => setName(event.target.value) }), _jsx("div", { className: "min-w-0 flex-1", children: _jsx(TagsInput, { "aria-label": "New exercise categories", value: categories, onChange: setCategories, disabled: pending, placeholder: "Add category" }) }), _jsxs(Button, { disabled: pending || !name.trim(), onClick: () => void addExercise(), children: [_jsx(Plus, { className: "size-4" }), "Add exercise"] })] }), exercises.isLoading ? (_jsx("p", { className: "text-muted-foreground text-sm", children: "Loading exercises\u2026" })) : exercises.isError ? (_jsx("p", { className: "text-destructive text-sm", children: "Could not load exercises." })) : rows.length === 0 ? (_jsx("p", { className: "text-muted-foreground text-sm", children: "No exercises yet." })) : (_jsxs(Collapsible, { className: "group/exercises space-y-2", children: [_jsx(CollapsibleTrigger, { asChild: true, children: _jsxs(Button, { variant: "ghost", size: "sm", className: "text-muted-foreground w-full justify-between", children: [rows.length, " ", rows.length === 1 ? "exercise" : "exercises", _jsx(ChevronDown, { className: "size-4 transition-transform group-data-[state=open]/exercises:rotate-180" })] }) }), _jsx(CollapsibleContent, { children: _jsx("div", { className: "divide-y rounded-lg border", children: rows.map((exercise) => (_jsx(ExerciseRow, { exercise: exercise, pending: pending, onPendingChange: (active) => setRowPending((count) => Math.max(0, count + (active ? 1 : -1))) }, String(exercise.id)))) }) })] }))] })] }));
}
// --- Races --------------------------------------------------------------------
function RaceDialog({ open, onOpenChange, }) {
    const queryClient = useQueryClient();
    const insert = useInsertRaceMutation();
    const [date, setDate] = useState("");
    const [name, setName] = useState("");
    const [distanceKm, setDistanceKm] = useState(null);
    const [elevationM, setElevationM] = useState(null);
    const valid = date !== "" && name.trim() !== "";
    const create = async () => {
        if (!valid || insert.isPending)
            return;
        try {
            await insert.mutateAsync({
                object: {
                    date,
                    name: name.trim(),
                    distance_m: distanceKm == null ? null : distanceKm * 1000,
                    elevation_gain_m: elevationM,
                },
            });
            await queryClient.invalidateQueries({ queryKey: ["races"] });
            setDate("");
            setName("");
            setDistanceKm(null);
            setElevationM(null);
            onOpenChange(false);
        }
        catch {
            toast.error("Could not create the race");
        }
    };
    return (_jsx(Dialog, { open: open, onOpenChange: onOpenChange, children: _jsxs(DialogContent, { className: "sm:max-w-md", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: "New race" }), _jsx(DialogDescription, { children: "An upcoming or past race event." })] }), _jsxs("div", { className: "space-y-5", children: [_jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "race-date", children: "Date" }), _jsx(DatePicker, { id: "race-date", value: date, disabled: insert.isPending, onChange: setDate })] }), _jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "race-name", children: "Name" }), _jsx(Input, { id: "race-name", value: name, placeholder: "e.g. Zegama Marathon", disabled: insert.isPending, onChange: (event) => setName(event.target.value) })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "race-distance", children: "Distance (km)" }), _jsx(NumberInput, { id: "race-distance", nonNegative: true, value: distanceKm, disabled: insert.isPending, onChange: setDistanceKm })] }), _jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: "race-elevation", children: "Elevation (m)" }), _jsx(NumberInput, { id: "race-elevation", nonNegative: true, value: elevationM, disabled: insert.isPending, onChange: setElevationM })] })] })] }), _jsx(DialogFooter, { children: _jsx(Button, { disabled: !valid || insert.isPending, onClick: () => void create(), children: insert.isPending ? "Creating…" : "Create race" }) })] }) }));
}
function RacesCard() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const races = useRacesQuery();
    const activities = useActivities();
    const remove = useDeleteRaceMutation();
    const [createOpen, setCreateOpen] = useState(false);
    const [mapOpen, setMapOpen] = useState(false);
    const today = new Date().toISOString().slice(0, 10);
    const list = [...(races.data ?? [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    // Local calendar date -> activity ids started that day. A race links to its
    // day's activity only when exactly one exists.
    const byDay = new Map();
    for (const activity of activities.data?.activities ?? []) {
        if (!activity.start_time)
            continue;
        const day = dayKey(new Date(activity.start_time));
        byDay.set(day, [...(byDay.get(day) ?? []), String(activity.id)]);
    }
    const activityForRace = (date) => {
        const ids = byDay.get(date);
        return ids && ids.length === 1 ? ids[0] : null;
    };
    const raceRoutes = list.flatMap((race) => {
        const activityId = activityForRace(String(race.date));
        return activityId
            ? [{ id: String(race.id), name: race.name, activityId }]
            : [];
    });
    const deleteRace = async (id) => {
        try {
            await remove.mutateAsync({ id });
            await queryClient.invalidateQueries({ queryKey: ["races"] });
        }
        catch {
            toast.error("Could not delete race");
        }
    };
    return (_jsxs(Card, { children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { children: "Races" }), _jsx(CardAction, { children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs(Button, { size: "sm", variant: "outline", onClick: () => setMapOpen(true), children: [_jsx(MapIcon, { className: "size-4" }), "Map"] }), _jsxs(Button, { size: "sm", onClick: () => setCreateOpen(true), children: [_jsx(Plus, { className: "size-4" }), "New race"] })] }) })] }), _jsxs(CardContent, { children: [_jsx(TimelineList, { items: list, getKey: (race) => String(race.id), isPast: (race) => String(race.date) < today, loading: races.isLoading, empty: _jsx("p", { className: "text-muted-foreground py-6 text-center text-sm", children: "No races yet." }), renderItem: (race) => {
                            const dist = Number(race.distance_m);
                            const elev = Number(race.elevation_gain_m);
                            const meta = [
                                dist ? `${(dist / 1000).toFixed(1)} km` : null,
                                elev ? `${Math.round(elev)} m` : null,
                            ]
                                .filter(Boolean)
                                .join(" · ");
                            const activityId = activityForRace(String(race.date));
                            return (_jsxs("div", { className: "hover:bg-muted group flex items-center gap-2 rounded-lg", children: [_jsxs("button", { type: "button", disabled: activityId == null, onClick: () => activityId && navigate(`/activities/${activityId}`), className: cn("min-w-0 flex-1 p-2 text-left", activityId != null && "cursor-pointer"), children: [_jsxs("span", { className: "flex items-center gap-1.5 truncate text-sm font-medium", children: [String(race.date) < today ? (_jsx(RaceIcon, { className: "text-race size-4 shrink-0" })) : null, _jsx("span", { className: "truncate", children: race.name })] }), _jsxs("span", { className: "text-muted-foreground block truncate text-xs", children: [format(new Date(`${String(race.date)}T00:00:00`), "d MMM yyyy"), meta ? ` · ${meta}` : ""] })] }), _jsxs(AlertDialog, { children: [_jsx(AlertDialogTrigger, { asChild: true, children: _jsx(Button, { variant: "ghost", size: "icon", className: "text-muted-foreground hover:text-destructive mr-1 size-8 shrink-0 sm:opacity-0 sm:group-hover:opacity-100", "aria-label": `Delete ${race.name}`, children: _jsx(Trash2, { className: "size-4" }) }) }), _jsxs(AlertDialogContent, { children: [_jsxs(AlertDialogHeader, { children: [_jsxs(AlertDialogTitle, { children: ["Delete ", race.name, "?"] }), _jsx(AlertDialogDescription, { children: "This removes the race from the calendar." })] }), _jsxs(AlertDialogFooter, { children: [_jsx(AlertDialogCancel, { children: "Cancel" }), _jsx(AlertDialogAction, { onClick: () => void deleteRace(race.id), children: "Delete" })] })] })] })] }));
                        } }), _jsx(RaceDialog, { open: createOpen, onOpenChange: setCreateOpen }), _jsx(Dialog, { open: mapOpen, onOpenChange: setMapOpen, children: _jsxs(DialogContent, { className: "flex h-[70svh] w-[calc(100vw-4rem)] max-w-none flex-col sm:max-w-none", children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: "Race routes" }), _jsx(DialogDescription, { children: "Every past race that matched a recorded activity." })] }), _jsx("div", { className: "isolate min-h-0 flex-1 overflow-hidden rounded-lg border", children: mapOpen ? (_jsx(Suspense, { fallback: null, children: _jsx(RacesMap, { races: raceRoutes }) })) : null })] }) })] })] }));
}
export function Settings() {
    // Two explicit stacks rather than one grid, so a tall card never stretches
    // the one beside it and each card keeps its column.
    return (_jsxs("div", { className: "grid grid-cols-1 items-start gap-4 p-4 lg:grid-cols-2", children: [_jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [_jsx(ObjectivePlanner, {}), _jsx(ShoesCard, {}), _jsx(GapCurveCard, {})] }), _jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [_jsx(RacesCard, {}), _jsx(ExercisesCard, {})] })] }));
}
