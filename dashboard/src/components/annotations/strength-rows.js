import { parseStrengthExercises } from "@/lib/annotations";
const emptyRow = () => ({
    exercise: "",
    sets: null,
    reps: null,
    weight: null,
});
export function strengthRowsReducer(state, action) {
    switch (action.type) {
        case "reset":
            return parseStrengthExercises(action.value);
        case "add":
            return [...state, emptyRow()];
        case "remove":
            return state.filter((_, index) => index !== action.index);
        case "edit":
            return state.map((row, index) => index === action.index ? { ...row, [action.field]: action.value } : row);
    }
}
