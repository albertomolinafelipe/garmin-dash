import { useEffect, useReducer, useRef, useState } from "react";
import { ChevronsUpDown, Plus, Trash2 } from "@/theme/icons";
import { useExercisesQuery } from "@/graphql/hooks";
import { SCALE_OPTIONS } from "@/lib/activity-types";
import { parseStrengthExercises, type AnnotationInput } from "@/lib/annotations";
import { Button } from "@/components/ui/button";
import { NumberInput } from "@/components/ui/number-input";
import { ExercisePicker } from "./exercise-picker";
import { SegmentedField } from "./fields";
import { strengthRowsReducer, type StrengthRowsAction } from "./strength-rows";

export interface StrengthActivity {
	id: unknown;
	feeling: number | null;
	effort: number | null;
	strength_exercises: unknown;
}
interface Props {
	activity: StrengthActivity;
	onSave: (patch: AnnotationInput) => unknown;
	foodOptions?: string[];
}

const NUMBER_FIELDS = ["sets", "reps", "weight"] as const;
type NumberField = (typeof NUMBER_FIELDS)[number];

const PLACEHOLDER: Record<NumberField, string> = {
	sets: "sets",
	reps: "reps",
	weight: "BW",
};

export function StrengthAnnotation({ activity, onSave }: Props) {
	const [rows, dispatch] = useReducer(
		strengthRowsReducer,
		activity.strength_exercises,
		parseStrengthExercises,
	);
	const dirty = useRef(false);
	const activityId = useRef(activity.id);
	// Saves read from this ref: a Tab right after an edit blurs before re-render.
	const latest = useRef(rows);
	latest.current = rows;

	const catalog = useExercisesQuery().data?.exercises ?? [];

	// Which picker is open: the "Add exercise" one, or a row's (by index).
	const [picker, setPicker] = useState<"add" | number | null>(null);

	// Number inputs by row and field, for keyboard flow and focusing a new row.
	const inputs = useRef(new Map<string, HTMLInputElement | null>());
	const inputKey = (index: number, field: NumberField) => `${index}:${field}`;
	const focusRow = useRef<number | null>(null);
	useEffect(() => {
		if (focusRow.current === null) return;
		inputs.current.get(inputKey(focusRow.current, "sets"))?.focus();
		focusRow.current = null;
	});

	const apply = (action: StrengthRowsAction) => {
		latest.current = strengthRowsReducer(latest.current, action);
		dispatch(action);
	};
	useEffect(() => {
		if (activityId.current !== activity.id) {
			activityId.current = activity.id;
			dirty.current = false;
			dispatch({ type: "reset", value: activity.strength_exercises });
		} else if (!dirty.current) {
			// Skip echoes of our own save so in-progress rows are not replaced.
			const incoming = parseStrengthExercises(activity.strength_exercises);
			const local = parseStrengthExercises(latest.current);
			if (JSON.stringify(incoming) !== JSON.stringify(local))
				dispatch({ type: "reset", value: activity.strength_exercises });
		}
	}, [activity.id, activity.strength_exercises]);
	const save = async () => {
		const snapshot = latest.current;
		const ok = await onSave({ strength_exercises: snapshot });
		// Edits made while the save was in flight are still unsaved.
		if (ok !== false && latest.current === snapshot) dirty.current = false;
	};
	const change = (action: StrengthRowsAction) => {
		dirty.current = true;
		apply(action);
	};

	const addExercise = (name: string) => {
		change({ type: "add", exercise: name });
		focusRow.current = latest.current.length - 1;
		void save();
	};
	const renameExercise = (index: number, name: string) => {
		change({ type: "edit", index, field: "exercise", value: name });
		focusRow.current = index;
		void save();
	};

	// Enter walks sets → reps → weight → next row's sets; on the last row's
	// weight it opens the picker to log the next exercise.
	const onEnter = (index: number, field: NumberField) => {
		const next = NUMBER_FIELDS[NUMBER_FIELDS.indexOf(field) + 1];
		if (next) inputs.current.get(inputKey(index, next))?.focus();
		else if (index < rows.length - 1)
			inputs.current.get(inputKey(index + 1, "sets"))?.focus();
		else setPicker("add");
	};

	const scale = (
		label: string,
		field: "feeling" | "effort",
		value: number | null,
	) => (
		<SegmentedField
			label={label}
			value={value?.toString() ?? ""}
			onChange={(next) => {
				if (next) void onSave({ [field]: Number(next) });
			}}
			options={SCALE_OPTIONS.map((option) => ({
				value: option.value,
				label: option.label,
				ariaLabel: `${label} ${option.label}`,
			}))}
		/>
	);
	return (
		<div className="space-y-4">
			<div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
				{scale("Feel", "feeling", activity.feeling)}
				{scale("Intensity", "effort", activity.effort)}
			</div>
			<div className="space-y-2">
				{rows.length > 0 && (
					<ul className="divide-y rounded-md border" aria-label="Exercises">
						{rows.map((row, index) => {
							return (
								<li
									// biome-ignore lint/suspicious/noArrayIndexKey: rows are positional and may repeat an exercise
									key={index}
									className="flex flex-col gap-2 px-3 py-2 sm:flex-row sm:items-center sm:gap-6"
								>
									<ExercisePicker
										catalog={catalog}
										value={row.exercise}
										open={picker === index}
										onOpenChange={(open) => setPicker(open ? index : null)}
										onPick={(name) => renameExercise(index, name)}
									>
										<button
											type="button"
											aria-label={`Change exercise ${row.exercise}`}
											className="group hover:bg-accent/60 focus-visible:ring-ring/50 -mx-1.5 flex min-w-0 flex-1 items-center gap-1 rounded-md px-1.5 py-1 text-left outline-none focus-visible:ring-[3px]"
										>
											<span className="min-w-0 flex-1 truncate text-sm font-medium">
												{row.exercise}
											</span>
											<ChevronsUpDown className="text-muted-foreground size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
										</button>
									</ExercisePicker>
									<div className="text-muted-foreground flex items-center gap-1.5 text-sm">
										{NUMBER_FIELDS.map((field, i) => (
											<span key={field} className="flex items-center gap-1.5">
												{i === 1 && <span aria-hidden>×</span>}
												{i === 2 && <span aria-hidden>@</span>}
												<NumberInput
													ref={(el) => {
														inputs.current.set(inputKey(index, field), el);
													}}
													aria-label={`${field} for ${row.exercise}`}
													placeholder={PLACEHOLDER[field]}
													integer={field !== "weight"}
													nonNegative
													className="text-foreground border-input/50 h-8 w-14 px-1.5 text-center"
													value={row[field]}
													onChange={(value) =>
														change({ type: "edit", index, field, value })
													}
													onBlur={() => void save()}
													onKeyDown={(event) => {
														if (event.key !== "Enter") return;
														event.preventDefault();
														onEnter(index, field);
													}}
												/>
											</span>
										))}
										<span aria-hidden>kg</span>
										<Button
											type="button"
											variant="ghost"
											size="icon"
											aria-label={`Remove ${row.exercise}`}
											className="hover:text-destructive ml-auto size-8 sm:ml-1"
											onClick={() => {
												change({ type: "remove", index });
												void save();
											}}
										>
											<Trash2 />
										</Button>
									</div>
								</li>
							);
						})}
					</ul>
				)}
				<ExercisePicker
					catalog={catalog}
					open={picker === "add"}
					onOpenChange={(open) => setPicker(open ? "add" : null)}
					onPick={addExercise}
				>
					<Button
						type="button"
						variant="outline"
						size="sm"
						className="text-muted-foreground w-full border-dashed"
					>
						<Plus /> Add exercise
					</Button>
				</ExercisePicker>
			</div>
		</div>
	);
}
