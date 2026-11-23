import { parseStrengthExercises } from "@/lib/annotations";

// Exercise tags are free text, with one convention: `muscle:<id>` marks a
// muscle the exercise works, primary first. Everything else is a plain
// category (movement pattern, equipment, sport).
export const MUSCLE_PREFIX = "muscle:";

export const MUSCLES = [
	{ id: "chest", label: "Chest" },
	{ id: "front-delts", label: "Front delts" },
	{ id: "side-delts", label: "Side delts" },
	{ id: "rear-delts", label: "Rear delts" },
	{ id: "upper-back", label: "Upper back" },
	{ id: "lats", label: "Lats" },
	{ id: "lower-back", label: "Lower back" },
	{ id: "biceps", label: "Biceps" },
	{ id: "triceps", label: "Triceps" },
	{ id: "forearms", label: "Forearms" },
	{ id: "abs", label: "Abs" },
	{ id: "obliques", label: "Obliques" },
	{ id: "hip-flexors", label: "Hip flexors" },
	{ id: "glutes", label: "Glutes" },
	{ id: "quads", label: "Quads" },
	{ id: "hamstrings", label: "Hamstrings" },
	{ id: "adductors", label: "Adductors" },
	{ id: "calves", label: "Calves" },
] as const;

export type MuscleId = (typeof MUSCLES)[number]["id"];

const MUSCLE_LABEL = new Map<string, string>(MUSCLES.map((m) => [m.id, m.label]));

// Movement patterns, in display order. The first one an exercise carries is
// its category in the catalog.
export const PATTERNS = [
	"push",
	"pull",
	"squat",
	"lunge",
	"hinge",
	"core",
	"carry",
	"plyometric",
	"conditioning",
	"isolation",
	"mobility",
] as const;

export const isMuscleTag = (tag: string) => tag.startsWith(MUSCLE_PREFIX);

export function muscleLabel(id: string): string {
	return MUSCLE_LABEL.get(id) ?? id;
}

/** Muscle ids from an exercise's tags, primary first. */
export function musclesOf(tags: readonly string[] | null | undefined): string[] {
	return (tags ?? [])
		.filter(isMuscleTag)
		.map((tag) => tag.slice(MUSCLE_PREFIX.length).trim())
		.filter(Boolean);
}

/** First movement-pattern tag, else the first non-muscle tag. */
export function patternOf(tags: readonly string[] | null | undefined): string | null {
	const plain = (tags ?? []).filter((tag) => !isMuscleTag(tag));
	return (
		plain.find((tag) => (PATTERNS as readonly string[]).includes(tag)) ??
		plain[0] ??
		null
	);
}

// A primary muscle takes the full set, each secondary muscle half of it.
export const SECONDARY_SHARE = 0.5;

export interface MuscleLoad {
	/** Weighted sets per muscle id. */
	sets: Map<string, number>;
	/** Logged sets whose exercise is missing from the catalog or has no muscle tags. */
	unmapped: number;
	/** Strength sessions that contributed. */
	sessions: number;
}

export interface StrengthLog {
	start_time: string | null;
	strength_exercises: unknown;
}

export function muscleLoad(
	logs: readonly StrengthLog[],
	catalog: readonly { name: string; categories: string[] | null }[],
	include: (log: StrengthLog) => boolean = () => true,
): MuscleLoad {
	const byName = new Map(
		catalog.map((e) => [e.name.trim().toLowerCase(), musclesOf(e.categories)]),
	);
	const sets = new Map<string, number>();
	let unmapped = 0;
	let sessions = 0;
	for (const log of logs) {
		if (!include(log)) continue;
		const entries = parseStrengthExercises(log.strength_exercises);
		if (entries.length === 0) continue;
		sessions++;
		for (const entry of entries) {
			// A row logged without a set count still happened at least once.
			const n = entry.sets ?? 1;
			if (n <= 0) continue;
			const muscles = byName.get(entry.exercise.trim().toLowerCase()) ?? [];
			if (muscles.length === 0) {
				unmapped += n;
				continue;
			}
			muscles.forEach((muscle, i) => {
				const share = i === 0 ? 1 : SECONDARY_SHARE;
				sets.set(muscle, (sets.get(muscle) ?? 0) + n * share);
			});
		}
	}
	return { sets, unmapped, sessions };
}
