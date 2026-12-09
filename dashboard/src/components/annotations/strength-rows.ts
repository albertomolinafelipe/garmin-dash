import { parseStrengthExercises, type StrengthEntry } from "@/lib/annotations";

export type StrengthRowsAction =
	| { type: "reset"; value: unknown }
	| { type: "add"; exercise: string }
	| { type: "remove"; index: number }
	| {
			type: "edit";
			index: number;
			field: keyof StrengthEntry;
			value: string | number | null;
	  };

export function strengthRowsReducer(
	state: StrengthEntry[],
	action: StrengthRowsAction,
): StrengthEntry[] {
	switch (action.type) {
		case "reset":
			return parseStrengthExercises(action.value);
		case "add":
			// Rows are only ever added from the picker, so they always have a name.
			return [
				...state,
				{ exercise: action.exercise, sets: null, reps: null, weight: null },
			];
		case "remove":
			return state.filter((_, index) => index !== action.index);
		case "edit":
			return state.map((row, index) =>
				index === action.index ? { ...row, [action.field]: action.value } : row,
			);
	}
}
