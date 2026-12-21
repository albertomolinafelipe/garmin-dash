import { lazy, Suspense, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { Map as MapIcon, Plus, Trash2 } from "@/theme/icons";
import { toast } from "sonner";

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { TimelineList } from "@/components/timeline-list";
import { useActivities } from "@/lib/queries";
import { dayKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
	useDeleteRaceMutation,
	useInsertRaceMutation,
	useRacesQuery,
} from "@/graphql/hooks";
import { raceIcon as RaceIcon } from "@/lib/plans";

// Leaflet ships its own CSS bundle, so keep it out of the initial bundle.
const RacesMap = lazy(() =>
	import("@/components/races-map").then((m) => ({ default: m.RacesMap })),
);

function RaceDialog({
	open,
	onOpenChange,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const queryClient = useQueryClient();
	const insert = useInsertRaceMutation();
	const [date, setDate] = useState("");
	const [name, setName] = useState("");
	const [distanceKm, setDistanceKm] = useState<number | null>(null);
	const [elevationM, setElevationM] = useState<number | null>(null);

	const valid = date !== "" && name.trim() !== "";

	const create = async () => {
		if (!valid || insert.isPending) return;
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
		} catch {
			toast.error("Could not create the race");
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>New race</DialogTitle>
					<DialogDescription>
						This saves the race to your calendar.
					</DialogDescription>
				</DialogHeader>
				<div className="space-y-5">
					<div className="grid gap-2">
						<Label htmlFor="race-date">Date</Label>
						<DatePicker
							id="race-date"
							value={date}
							disabled={insert.isPending}
							onChange={setDate}
						/>
					</div>
					<div className="grid gap-2">
						<Label htmlFor="race-name">Name</Label>
						<Input
							id="race-name"
							value={name}
							placeholder="e.g. Zegama Marathon"
							disabled={insert.isPending}
							onChange={(event) => setName(event.target.value)}
						/>
					</div>
					<div className="grid grid-cols-2 gap-3">
						<div className="grid gap-2">
							<Label htmlFor="race-distance">Distance (km)</Label>
							<NumberInput
								id="race-distance"
								nonNegative
								value={distanceKm}
								disabled={insert.isPending}
								onChange={setDistanceKm}
							/>
						</div>
						<div className="grid gap-2">
							<Label htmlFor="race-elevation">Elevation (m)</Label>
							<NumberInput
								id="race-elevation"
								nonNegative
								value={elevationM}
								disabled={insert.isPending}
								onChange={setElevationM}
							/>
						</div>
					</div>
				</div>
				<DialogFooter>
					<Button
						disabled={!valid || insert.isPending}
						onClick={() => void create()}
					>
						{insert.isPending ? "Creating…" : "Create race"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

export function RacesCard() {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	const races = useRacesQuery();
	const activities = useActivities();
	const remove = useDeleteRaceMutation();
	const [createOpen, setCreateOpen] = useState(false);
	const [mapOpen, setMapOpen] = useState(false);
	const today = dayKey(new Date());

	const list = [...(races.data ?? [])].sort((a, b) =>
		String(a.date).localeCompare(String(b.date)),
	);

	// Local calendar date -> activity ids started that day. A race links to its
	// day's activity only when exactly one exists.
	const byDay = new Map<string, string[]>();
	for (const activity of activities.data?.activities ?? []) {
		if (!activity.start_time) continue;
		const day = dayKey(new Date(activity.start_time));
		byDay.set(day, [...(byDay.get(day) ?? []), String(activity.id)]);
	}
	const activityForRace = (date: string): string | null => {
		const ids = byDay.get(date);
		return ids && ids.length === 1 ? ids[0] : null;
	};

	const raceRoutes = list.flatMap((race) => {
		const activityId = activityForRace(String(race.date));
		return activityId
			? [{ id: String(race.id), name: race.name, activityId }]
			: [];
	});

	const deleteRace = async (id: unknown) => {
		try {
			await remove.mutateAsync({ id });
			await queryClient.invalidateQueries({ queryKey: ["races"] });
		} catch {
			toast.error("Could not delete race");
		}
	};

	return (
		<Card className="gap-3 py-4">
			<CardHeader className="px-4">
				<CardTitle>Races</CardTitle>
				<CardAction>
					<div className="flex items-center gap-2">
						<Button
							size="sm"
							variant="outline"
							onClick={() => setMapOpen(true)}
						>
							<MapIcon className="size-4" />
							Map
						</Button>
						<Button size="sm" onClick={() => setCreateOpen(true)}>
							<Plus className="size-4" />
							New race
						</Button>
					</div>
				</CardAction>
			</CardHeader>
			<CardContent className="px-4">
				<TimelineList
					items={list}
					getKey={(race) => String(race.id)}
					isPast={(race) => String(race.date) < today}
					loading={races.isLoading}
					noUpcoming="No upcoming races."
					empty={
						<p className="text-muted-foreground py-6 text-center text-sm">
							No races yet.
						</p>
					}
					renderItem={(race) => {
						const dist = Number(race.distance_m);
						const elev = Number(race.elevation_gain_m);
						const meta = [
							dist ? `${(dist / 1000).toFixed(1)} km` : null,
							elev ? `${Math.round(elev)} m` : null,
						]
							.filter(Boolean)
							.join(" · ");
						const activityId = activityForRace(String(race.date));
						return (
							<div className="hover:bg-muted group flex items-center gap-2 rounded-lg">
								<button
									type="button"
									disabled={activityId == null}
									onClick={() =>
										activityId && navigate(`/activities/${activityId}`)
									}
									className={cn(
										"min-w-0 flex-1 p-2 text-left",
										activityId != null && "cursor-pointer",
									)}
								>
									<span className="flex items-center gap-1.5 truncate text-sm font-medium">
										{String(race.date) < today ? (
											<RaceIcon className="text-race size-4 shrink-0" />
										) : null}
										<span className="truncate">{race.name}</span>
									</span>
									<span className="text-muted-foreground block truncate text-xs">
										{format(
											new Date(`${String(race.date)}T00:00:00`),
											"d MMM yyyy",
										)}
										{meta ? ` · ${meta}` : ""}
									</span>
								</button>
								<AlertDialog>
									<AlertDialogTrigger asChild>
										<Button
											variant="ghost"
											size="icon"
											className="text-muted-foreground hover:text-destructive mr-1 size-8 shrink-0 sm:opacity-0 sm:group-hover:opacity-100"
											aria-label={`Delete ${race.name}`}
										>
											<Trash2 className="size-4" />
										</Button>
									</AlertDialogTrigger>
									<AlertDialogContent>
										<AlertDialogHeader>
											<AlertDialogTitle>Delete {race.name}?</AlertDialogTitle>
											<AlertDialogDescription>
												This removes the race from the calendar.
											</AlertDialogDescription>
										</AlertDialogHeader>
										<AlertDialogFooter>
											<AlertDialogCancel>Cancel</AlertDialogCancel>
											<AlertDialogAction
												onClick={() => void deleteRace(race.id)}
											>
												Delete
											</AlertDialogAction>
										</AlertDialogFooter>
									</AlertDialogContent>
								</AlertDialog>
							</div>
						);
					}}
				/>
				<RaceDialog open={createOpen} onOpenChange={setCreateOpen} />
				<Dialog open={mapOpen} onOpenChange={setMapOpen}>
					<DialogContent className="flex h-[70svh] w-[calc(100vw-4rem)] max-w-none flex-col sm:max-w-none">
						<DialogHeader>
							<DialogTitle>Race routes</DialogTitle>
							<DialogDescription>
								Every past race that matched a recorded activity.
							</DialogDescription>
						</DialogHeader>
						<div className="isolate min-h-0 flex-1 overflow-hidden rounded-lg border">
							{mapOpen ? (
								<Suspense fallback={null}>
									<RacesMap races={raceRoutes} />
								</Suspense>
							) : null}
						</div>
					</DialogContent>
				</Dialog>
			</CardContent>
		</Card>
	);
}
