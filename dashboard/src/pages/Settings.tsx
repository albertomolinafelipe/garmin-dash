import { type FocusEvent, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Plus, Trash2 } from "@/theme/icons";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { TagsInput } from "@/components/ui/tags-input";
import { ObjectivePlanner } from "@/components/settings/objective-planner";
import {
	useDeleteExerciseMutation,
	useExercisesQuery,
	useInsertExerciseMutation,
	useUpdateExerciseMutation,
} from "@/graphql/hooks";
import { GapCurveCard } from "@/components/settings/gap-curve-card";

// --- Exercises ----------------------------------------------------------------

function exerciseError(error: unknown) {
	const message = error instanceof Error ? error.message.toLowerCase() : "";
	if (message.includes("unique") || message.includes("duplicate")) {
		return "An exercise with that name already exists";
	}
	return "Could not save the exercise";
}

function ExerciseRow({
	exercise,
	pending,
	onPendingChange,
}: {
	exercise: { id: unknown; name: string; categories: string[] };
	pending: boolean;
	onPendingChange: (pending: boolean) => void;
}) {
	const queryClient = useQueryClient();
	const update = useUpdateExerciseMutation();
	const remove = useDeleteExerciseMutation();
	const [name, setName] = useState(exercise.name);
	const [categories, setCategories] = useState<string[]>(
		exercise.categories ?? [],
	);

	useEffect(() => {
		if (!update.isPending) {
			setName(exercise.name);
			setCategories(exercise.categories ?? []);
		}
	}, [exercise, update.isPending]);

	const runUpdate = async (set: { name?: string; categories?: string[] }) => {
		onPendingChange(true);
		try {
			await update.mutateAsync({ id: exercise.id, set });
			await queryClient.invalidateQueries({ queryKey: ["exercises"] });
		} catch (error) {
			setName(exercise.name);
			setCategories(exercise.categories ?? []);
			toast.error(exerciseError(error));
		} finally {
			onPendingChange(false);
		}
	};

	const saveName = () => {
		const normalized = name.trim();
		if (!normalized) return setName(exercise.name);
		if (normalized !== exercise.name) void runUpdate({ name: normalized });
	};
	const saveCategories = (event: FocusEvent<HTMLFieldSetElement>) => {
		if (event.currentTarget.contains(event.relatedTarget as Node | null))
			return;
		if (
			JSON.stringify(categories) !== JSON.stringify(exercise.categories ?? [])
		) {
			void runUpdate({ categories: categories ?? [] });
		}
	};
	const deleteExercise = async () => {
		onPendingChange(true);
		try {
			await remove.mutateAsync({ id: exercise.id });
			await queryClient.invalidateQueries({ queryKey: ["exercises"] });
		} catch (error) {
			toast.error(exerciseError(error));
		} finally {
			onPendingChange(false);
		}
	};

	return (
		<div className="hover:bg-muted/40 group flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center">
			<Input
				aria-label={`Name for ${exercise.name}`}
				value={name}
				disabled={pending}
				className="border-transparent font-medium shadow-none focus-visible:border-input hover:border-input sm:w-52"
				onChange={(event) => setName(event.target.value)}
				onBlur={saveName}
			/>
			<fieldset
				className="min-w-0 flex-1"
				disabled={pending}
				onBlur={saveCategories}
			>
				<TagsInput
					aria-label={`Categories for ${exercise.name}`}
					value={categories}
					onChange={setCategories}
					disabled={pending}
					placeholder="Add category"
				/>
			</fieldset>
			<AlertDialog>
				<AlertDialogTrigger asChild>
					<Button
						variant="ghost"
						size="icon"
						disabled={pending}
						aria-label={`Delete ${exercise.name}`}
						className="text-muted-foreground hover:text-destructive shrink-0 sm:opacity-0 sm:group-hover:opacity-100"
					>
						<Trash2 className="size-4" />
					</Button>
				</AlertDialogTrigger>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Delete {exercise.name}?</AlertDialogTitle>
						<AlertDialogDescription>
							This removes the exercise from the catalog.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction onClick={() => void deleteExercise()}>
							Delete
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}

function ExercisesCard() {
	const queryClient = useQueryClient();
	const exercises = useExercisesQuery();
	const insert = useInsertExerciseMutation();
	const [name, setName] = useState("");
	const [categories, setCategories] = useState<string[]>([]);
	const [rowPending, setRowPending] = useState(0);
	const pending = insert.isPending || rowPending > 0;

	const addExercise = async () => {
		const normalized = name.trim();
		if (!normalized || pending) return;
		try {
			await insert.mutateAsync({
				name: normalized,
				categories: categories ?? [],
			});
			setName("");
			setCategories([]);
			await queryClient.invalidateQueries({ queryKey: ["exercises"] });
		} catch (error) {
			toast.error(exerciseError(error));
		}
	};

	const rows = exercises.data?.exercises ?? [];

	return (
		<Card>
			<CardHeader>
				<CardTitle>Exercise catalog</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="bg-muted/30 flex flex-col gap-2 rounded-lg border border-dashed p-3 sm:flex-row sm:items-center">
					<Input
						aria-label="New exercise name"
						value={name}
						disabled={pending}
						placeholder="Exercise name"
						className="sm:w-52"
						onChange={(event) => setName(event.target.value)}
					/>
					<div className="min-w-0 flex-1">
						<TagsInput
							aria-label="New exercise categories"
							value={categories}
							onChange={setCategories}
							disabled={pending}
							placeholder="Add category"
						/>
					</div>
					<Button
						disabled={pending || !name.trim()}
						onClick={() => void addExercise()}
					>
						<Plus className="size-4" />
						Add exercise
					</Button>
				</div>

				{exercises.isLoading ? (
					<p className="text-muted-foreground text-sm">Loading exercises…</p>
				) : exercises.isError ? (
					<p className="text-destructive text-sm">Could not load exercises.</p>
				) : rows.length === 0 ? (
					<p className="text-muted-foreground text-sm">No exercises yet.</p>
				) : (
					<Collapsible className="group/exercises space-y-2">
						<CollapsibleTrigger asChild>
							<Button
								variant="ghost"
								size="sm"
								className="text-muted-foreground w-full justify-between"
							>
								{rows.length} {rows.length === 1 ? "exercise" : "exercises"}
								<ChevronDown className="size-4 transition-transform group-data-[state=open]/exercises:rotate-180" />
							</Button>
						</CollapsibleTrigger>
						<CollapsibleContent>
							<div className="divide-y rounded-lg border">
								{rows.map((exercise) => (
									<ExerciseRow
										key={String(exercise.id)}
										exercise={exercise}
										pending={pending}
										onPendingChange={(active) =>
											setRowPending((count) =>
												Math.max(0, count + (active ? 1 : -1)),
											)
										}
									/>
								))}
							</div>
						</CollapsibleContent>
					</Collapsible>
				)}
			</CardContent>
		</Card>
	);
}

export function Settings() {
	// Two explicit stacks rather than one grid, so a tall card never stretches
	// the one beside it and each card keeps its column.
	return (
		<div className="grid grid-cols-1 items-start gap-4 p-4 lg:grid-cols-2">
			<div className="flex min-w-0 flex-col gap-4">
				<ObjectivePlanner />
				<GapCurveCard />
			</div>
			<div className="flex min-w-0 flex-col gap-4">
				<ExercisesCard />
			</div>
		</div>
	);
}
