import { type ReactNode, useMemo, useState } from "react";
import type { MuscleGroup, MuscleMapValues } from "@musclemap/core";
import { MuscleMap as BodyMap } from "@musclemap/react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExercisesQuery } from "@/graphql/hooks";
import { categoryColor } from "@/lib/activity-types";
import { type MuscleLoad, muscleLabel, muscleLoad } from "@/lib/muscles";
import { cn } from "@/lib/utils";

// Our `muscle:<id>` tags -> the body diagram's muscle groups. The diagram has
// no single upper-back surface (it splits traps and rhomboids) and no hip
// flexors, which therefore only appear in the list.
const GROUPS: Record<string, MuscleGroup[]> = {
	chest: ["CHEST"],
	"front-delts": ["SHOULDERS_FRONT"],
	"side-delts": ["SHOULDERS_SIDE"],
	"rear-delts": ["SHOULDERS_REAR"],
	"upper-back": ["TRAPEZIUS", "RHOMBOIDS"],
	lats: ["LATS"],
	"lower-back": ["BACK_LOWER"],
	biceps: ["BICEPS"],
	triceps: ["TRICEPS"],
	forearms: ["FOREARMS"],
	abs: ["CORE"],
	obliques: ["OBLIQUES"],
	glutes: ["GLUTES"],
	quads: ["QUADS"],
	hamstrings: ["HAMSTRINGS"],
	adductors: ["ADDUCTORS"],
	calves: ["CALVES"],
};

const fmtSets = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/** Body heatmap values: score is sets relative to the session's top muscle. */
export function toBodyValues(sets: Map<string, number>): {
	values: MuscleMapValues;
	labels: Partial<Record<MuscleGroup, string>>;
	owner: Partial<Record<MuscleGroup, string>>;
} {
	const max = Math.max(0, ...sets.values()) || 1;
	const values: MuscleMapValues = {};
	const labels: Partial<Record<MuscleGroup, string>> = {};
	const owner: Partial<Record<MuscleGroup, string>> = {};
	for (const [muscle, groups] of Object.entries(GROUPS)) {
		for (const group of groups) labels[group] = muscleLabel(muscle);
	}
	for (const [muscle, value] of sets) {
		for (const group of GROUPS[muscle] ?? []) {
			values[group] = { score: Math.round((value / max) * 100), sets: +value.toFixed(1) };
			owner[group] = muscle;
		}
	}
	return { values, labels, owner };
}

/** Front/back body heatmap plus a ranked list of muscles by weighted sets. */
export function MuscleMap({ load }: { load: MuscleLoad }) {
	const [selected, setSelected] = useState<string | null>(null);
	const ranked = [...load.sets.entries()].sort((a, b) => b[1] - a[1]);
	const max = ranked[0]?.[1] ?? 1;
	const body = useMemo(() => toBodyValues(load.sets), [load.sets]);
	const undrawn = ranked.map(([muscle]) => muscle).filter((muscle) => !GROUPS[muscle]);

	if (ranked.length === 0) {
		return (
			<p className="text-muted-foreground py-6 text-center text-sm">
				{load.unmapped > 0
					? "None of the logged exercises have muscle tags yet."
					: "Log exercises to see the muscles worked."}
			</p>
		);
	}

	return (
		<div className="flex flex-col gap-4 sm:flex-row">
			{/* The figures are drawn in dark slate, so they sit on their own dark
			    panel in both themes. */}
			<div className="flex min-w-0 flex-[3] justify-center rounded-lg bg-slate-950 p-2 [&_svg]:h-auto [&_svg]:max-w-full">
				<BodyMap
					values={body.values}
					view="BOTH"
					monochromeColor={categoryColor.strength}
					labels={body.labels}
					tooltipFields={["group", "sets"]}
					figureWidth={150}
					glow={false}
					onSelectMuscle={({ group }) => setSelected(body.owner[group] ?? null)}
				/>
			</div>
			<div className="flex min-w-0 flex-[2] flex-col gap-1.5">
				<ul className="space-y-1" aria-label="Sets per muscle">
					{ranked.map(([muscle, value]) => (
						<li
							key={muscle}
							className={cn(
								"rounded-sm px-1 py-0.5 text-xs",
								selected === muscle && "bg-muted",
							)}
							onMouseEnter={() => setSelected(muscle)}
							onMouseLeave={() => setSelected(null)}
						>
							<div className="flex items-center justify-between gap-2">
								<span>{muscleLabel(muscle)}</span>
								<span className="text-muted-foreground font-mono tabular-nums">
									{fmtSets(value)}
								</span>
							</div>
							<div className="bg-muted mt-0.5 h-1 overflow-hidden rounded-full">
								<div
									className="h-full rounded-full"
									style={{
										width: `${(value / max) * 100}%`,
										backgroundColor: categoryColor.strength,
									}}
								/>
							</div>
						</li>
					))}
				</ul>
				<Note>
					Sets per muscle: primary muscle counts the full set, secondary muscles half.
					{load.unmapped > 0
						? ` ${fmtSets(load.unmapped)} ${load.unmapped === 1 ? "set" : "sets"} from exercises without muscle tags not shown.`
						: ""}
					{undrawn.length > 0
						? ` ${undrawn.map(muscleLabel).join(", ")} not drawn on the body.`
						: ""}
				</Note>
			</div>
		</div>
	);
}

function Note({ children }: { children: ReactNode }) {
	return <p className="text-muted-foreground mt-auto pt-2 text-[11px] leading-snug">{children}</p>;
}

/** Muscle map card for one strength activity's logged exercises. */
export function MuscleMapCard({
	activity,
}: {
	activity: { start_time: string | null; strength_exercises: unknown };
}) {
	const exercises = useExercisesQuery();
	const catalog = exercises.data?.exercises;
	const load = useMemo(
		() =>
			muscleLoad(
				[{ start_time: activity.start_time, strength_exercises: activity.strength_exercises }],
				catalog ?? [],
			),
		[activity.start_time, activity.strength_exercises, catalog],
	);

	return (
		<Card className="gap-4 py-4">
			<CardHeader className="px-6">
				<CardTitle className="text-sm">Muscles worked</CardTitle>
			</CardHeader>
			<CardContent className="px-6">
				{exercises.isLoading ? (
					<p className="text-muted-foreground text-sm">Loading…</p>
				) : (
					<MuscleMap load={load} />
				)}
			</CardContent>
		</Card>
	);
}
