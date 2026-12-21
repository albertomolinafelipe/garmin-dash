import { type ReactNode, useMemo, useRef, useState } from "react";
import { Check, Plus } from "@/theme/icons";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { musclesOf, muscleLabel, PATTERNS, patternOf } from "@/lib/muscles";
import { cn } from "@/lib/utils";

export interface CatalogExercise {
	name: string;
	categories: string[] | null;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Catalog grouped by movement pattern, in PATTERNS order, "Other" last. */
function groupCatalog(catalog: readonly CatalogExercise[]) {
	const groups = new Map<string, CatalogExercise[]>();
	for (const exercise of catalog) {
		const key = patternOf(exercise.categories) ?? "other";
		groups.set(key, [...(groups.get(key) ?? []), exercise]);
	}
	const rank = (key: string) => {
		const i = (PATTERNS as readonly string[]).indexOf(key);
		return i === -1 ? (key === "other" ? Number.MAX_SAFE_INTEGER : PATTERNS.length) : i;
	};
	return [...groups.entries()].sort(
		([a], [b]) => rank(a) - rank(b) || a.localeCompare(b),
	);
}

/** Muscle names for a catalog entry, primary first ("Chest · Triceps"). */
function musclesLine(categories: string[] | null | undefined): string {
	return musclesOf(categories).map(muscleLabel).join(" · ");
}

interface ExercisePickerProps {
	catalog: readonly CatalogExercise[];
	/** The current exercise, checked in the list (when changing an existing row). */
	value?: string;
	onPick: (name: string) => void;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	children: ReactNode;
	align?: "start" | "center" | "end";
}

// Searchable exercise list in a popover. Search matches names and muscles; a
// name that is not in the catalog can still be used as typed.
export function ExercisePicker({
	catalog,
	value,
	onPick,
	open,
	onOpenChange,
	children,
	align = "start",
}: ExercisePickerProps) {
	const [query, setQuery] = useState("");
	const groups = useMemo(() => groupCatalog(catalog), [catalog]);
	const typed = query.trim();
	const known = catalog.some(
		(exercise) => exercise.name.toLowerCase() === typed.toLowerCase(),
	);
	const picked = useRef(false);
	const pick = (name: string) => {
		picked.current = true;
		onPick(name);
		onOpenChange(false);
		setQuery("");
	};

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				onOpenChange(next);
				if (!next) setQuery("");
			}}
		>
			<PopoverTrigger asChild>{children}</PopoverTrigger>
			<PopoverContent
				align={align}
				className="w-72 p-0"
				// After a pick the caller moves focus into the row it added or
				// changed; Escape or a click outside returns focus to the trigger.
				onCloseAutoFocus={(event) => {
					if (!picked.current) return;
					picked.current = false;
					event.preventDefault();
				}}
			>
				<Command>
					<CommandInput
						placeholder="Search exercises…"
						value={query}
						onValueChange={setQuery}
					/>
					<CommandList>
						{!(typed && !known) && (
							<CommandEmpty>No exercises found.</CommandEmpty>
						)}
						{typed && !known && (
							// forceMount on the group too: cmdk hides groups with no filter match.
							<CommandGroup forceMount>
								<CommandItem
									forceMount
									value={`__custom__${typed}`}
									onSelect={() => pick(typed)}
								>
									<Plus className="text-muted-foreground" />
									Use “{typed}”
								</CommandItem>
							</CommandGroup>
						)}
						{groups.map(([pattern, exercises]) => (
							<CommandGroup key={pattern} heading={capitalize(pattern)}>
								{exercises.map((exercise) => {
									const muscles = musclesLine(exercise.categories);
									return (
										<CommandItem
											key={exercise.name}
											value={exercise.name}
											keywords={musclesOf(exercise.categories).map(muscleLabel)}
											onSelect={() => pick(exercise.name)}
										>
											<div className="flex min-w-0 flex-1 flex-col">
												<span className="truncate">{exercise.name}</span>
												{muscles && (
													<span className="text-muted-foreground truncate text-xs">
														{muscles}
													</span>
												)}
											</div>
											<Check
												className={cn(
													"shrink-0",
													value === exercise.name ? "opacity-100" : "opacity-0",
												)}
											/>
										</CommandItem>
									);
								})}
							</CommandGroup>
						))}
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}
