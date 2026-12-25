import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/ui/select";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
	useDeleteDayPlanMutation,
	useInsertDayPlanMutation,
	useSportsQuery,
	useUpdateDayPlanMutation,
} from "@/graphql/hooks";
import { dayKey, LOCALE } from "@/lib/format";
import { ANY_SPORT, sportIcon } from "@/lib/plans";
import type { DayPlan } from "./model";

// Open on a day to add a plan, or on an existing plan to edit it. `plan` is the
// row being edited; `day` alone means a fresh one.
export interface DayPlanTarget {
	day: Date;
	plan?: DayPlan;
}

// Omit unset fields for old schemas. Send explicit null only to clear a saved target.
function targetValue(input: string, previous: unknown, scale = 1) {
	if (!input) return previous == null ? undefined : null;
	return Number(input) * scale;
}

export function DayPlanDialog({
	target,
	onClose,
}: {
	target: DayPlanTarget | null;
	onClose: () => void;
}) {
	const queryClient = useQueryClient();
	const insert = useInsertDayPlanMutation();
	const update = useUpdateDayPlanMutation();
	const remove = useDeleteDayPlanMutation();
	const { data: sports } = useSportsQuery();
	const editing = target?.plan;
	const [sport, setSport] = useState(ANY_SPORT);
	const [note, setNote] = useState("");
	const [effort, setEffort] = useState("");
	const [minutes, setMinutes] = useState("");
	const [distance, setDistance] = useState("");
	const [gain, setGain] = useState("");
	const ascentAllowed = ["running", "hiking", "skiing", "cycling"].includes(
		sport,
	);
	const distanceAllowed = ascentAllowed || sport === "swimming";

	// Seed the form whenever the dialog opens on a different target.
	useEffect(() => {
		if (!target) return;
		setSport(target.plan?.sport ?? ANY_SPORT);
		setNote(target.plan?.note ?? "");
		setEffort(String(target.plan?.effort ?? ""));
		setMinutes(String(target.plan?.duration_min ?? ""));
		setDistance(
			target.plan?.distance_m == null
				? ""
				: String(Number(target.plan.distance_m) / 1000),
		);
		setGain(String(target.plan?.elevation_gain_m ?? ""));
	}, [target]);

	const SportIcon = sportIcon(sport === ANY_SPORT ? null : sport);
	const sportLabel =
		sports?.find((s) => s.value === sport)?.label ?? "Any sport";
	const busy = insert.isPending || update.isPending || remove.isPending;
	const saveLabel = editing ? "Save" : "Add plan";

	const targets = {
		effort: targetValue(effort, editing?.effort),
		duration_min: targetValue(minutes, editing?.duration_min),
		distance_m: targetValue(
			distanceAllowed ? distance : "",
			editing?.distance_m,
			1000,
		),
		elevation_gain_m: targetValue(
			ascentAllowed ? gain : "",
			editing?.elevation_gain_m,
		),
	};
	const hasContent =
		!!note.trim() || Object.values(targets).some((value) => value != null);
	const save = async () => {
		if (!target || !hasContent || busy) return;
		const fields = {
			sport: sport === ANY_SPORT ? null : sport,
			note: note.trim() || null,
			...targets,
		};
		try {
			if (editing) {
				await update.mutateAsync({ id: editing.id, set: fields });
			} else {
				await insert.mutateAsync({
					object: { date: dayKey(target.day), ...fields },
				});
			}
			await queryClient.invalidateQueries({ queryKey: ["day-plans"] });
			onClose();
		} catch {
			toast.error(editing ? "Could not save the plan" : "Could not add plan");
		}
	};

	const destroy = async () => {
		if (!editing || busy) return;
		try {
			await remove.mutateAsync({ id: editing.id });
			await queryClient.invalidateQueries({ queryKey: ["day-plans"] });
			onClose();
		} catch {
			toast.error("Could not delete the plan");
		}
	};

	return (
		<Dialog open={target !== null} onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
				<DialogHeader>
					<DialogTitle>{editing ? "Edit plan" : "Add plan"}</DialogTitle>
					<DialogDescription>
						{editing?.source === "coach" && "Coach suggestion · "}
						{target
							? target.day.toLocaleDateString(LOCALE, {
									weekday: "long",
									month: "long",
									day: "numeric",
								})
							: "Select a calendar day"}
					</DialogDescription>
				</DialogHeader>
				<form
					id="day-plan-form"
					className="flex flex-col gap-4"
					onSubmit={(event) => {
						event.preventDefault();
						void save();
					}}
				>
					<div className="flex flex-col gap-2">
						<Label>Sport</Label>
						<Select value={sport} onValueChange={setSport}>
							<SelectTrigger aria-label="Sport" className="w-full">
								<span className="flex items-center gap-2">
									<SportIcon className="size-4" />
									{sportLabel}
								</span>
							</SelectTrigger>
							<SelectContent>
								<SelectItem value={ANY_SPORT}>
									<span className="flex items-center gap-2">
										<SportIcon className="size-4" />
										Any sport
									</span>
								</SelectItem>
								{(sports ?? []).map((s) => {
									const Icon = sportIcon(s.value);
									return (
										<SelectItem key={s.value} value={s.value}>
											<span className="flex items-center gap-2">
												<Icon className="size-4" />
												{s.label}
											</span>
										</SelectItem>
									);
								})}
							</SelectContent>
						</Select>
					</div>
					<div className="flex flex-col gap-2">
						<Label id="day-plan-effort">Perceived effort</Label>
						<ToggleGroup
							type="single"
							aria-labelledby="day-plan-effort"
							value={effort}
							onValueChange={setEffort}
							className="w-full"
							variant="outline"
						>
							{[1, 2, 3, 4, 5].map((level) => (
								<ToggleGroupItem
									key={level}
									value={String(level)}
									className="flex-1 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
								>
									{level}
								</ToggleGroupItem>
							))}
						</ToggleGroup>
					</div>
					<div className="grid grid-cols-2 gap-3">
						<Label className="flex-col items-start">
							Duration (min)
							<Input
								type="number"
								min="1"
								max="2147483647"
								step="1"
								value={minutes}
								onChange={(e) => setMinutes(e.target.value)}
							/>
						</Label>
						{distanceAllowed && (
							<Label className="flex-col items-start">
								Distance (km)
								<Input
									type="number"
									min="0.000001"
									step="any"
									value={distance}
									onChange={(e) => setDistance(e.target.value)}
								/>
							</Label>
						)}
						{ascentAllowed && (
							<Label className="flex-col items-start">
								Elevation gain (m)
								<Input
									type="number"
									min="0"
									step="any"
									value={gain}
									onChange={(e) => setGain(e.target.value)}
								/>
							</Label>
						)}
					</div>
					<div className="flex flex-col gap-2">
						<Label htmlFor="day-plan-note">Note</Label>
						<Textarea
							id="day-plan-note"
							autoFocus
							value={note}
							onChange={(event) => setNote(event.target.value)}
							placeholder="Optional workout details"
						/>
					</div>
				</form>
				<DialogFooter>
					{editing ? (
						<Button
							variant="ghost"
							className="text-destructive sm:mr-auto"
							disabled={busy}
							onClick={() => void destroy()}
						>
							Delete
						</Button>
					) : null}
					<Button variant="ghost" onClick={onClose}>
						Cancel
					</Button>
					<Button
						type="submit"
						form="day-plan-form"
						disabled={!hasContent || busy}
					>
						{busy ? "Saving…" : saveLabel}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
