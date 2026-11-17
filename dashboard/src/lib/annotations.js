const WRITABLE_KEYS = [
    "name",
    "subtype",
    "feeling",
    "effort",
    "food_during",
    "food_after",
    "caffeine",
    "weather",
    "notes",
    "focus",
    "hard_tries",
    "strength_exercises",
    "shoe_id",
];
const EMPTY_TO_NULL_KEYS = new Set([
    "caffeine",
    "subtype",
    "weather",
    "focus",
]);
export function toActivitySetInput(patch) {
    const set = {};
    const source = patch;
    for (const key of WRITABLE_KEYS) {
        const value = source[key];
        if (value === undefined)
            continue;
        set[key] = EMPTY_TO_NULL_KEYS.has(key) && value === "" ? null : value;
    }
    return set;
}
function nullableFiniteNumber(value) {
    if (value === null || value === undefined)
        return null;
    return typeof value === "number" && Number.isFinite(value)
        ? value
        : undefined;
}
export function parseStrengthExercises(json) {
    let value = json;
    if (typeof value === "string") {
        try {
            value = JSON.parse(value);
        }
        catch {
            return [];
        }
    }
    if (!Array.isArray(value))
        return [];
    return value.flatMap((row) => {
        if (typeof row !== "object" || row === null || Array.isArray(row))
            return [];
        const candidate = row;
        if (typeof candidate.exercise !== "string" ||
            candidate.exercise.trim() === "") {
            return [];
        }
        const sets = nullableFiniteNumber(candidate.sets);
        const reps = nullableFiniteNumber(candidate.reps);
        const weight = nullableFiniteNumber(candidate.weight);
        if (sets === undefined || reps === undefined || weight === undefined)
            return [];
        return [{ exercise: candidate.exercise, sets, reps, weight }];
    });
}
