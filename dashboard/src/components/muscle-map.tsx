import {
	type CSSProperties,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import type { MuscleGroup, MuscleMapValues } from "@musclemap/core";
import { MuscleMap as BodyMap } from "@musclemap/react";

import { Card, CardContent } from "@/components/ui/card";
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

	// Fade an edge of the scrolling list only while there is more to scroll to
	// on that side, so a list that fits shows every row at full strength.
	const scrollRef = useRef<HTMLDivElement>(null);
	const [fade, setFade] = useState({ top: false, bottom: false });
	const updateFade = useCallback(() => {
		const el = scrollRef.current;
		if (!el) return;
		const top = el.scrollTop > 1;
		const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
		setFade((f) => (f.top === top && f.bottom === bottom ? f : { top, bottom }));
	}, []);
	const hasRows = ranked.length > 0;
	useEffect(() => {
		const el = scrollRef.current;
		if (!el) return;
		updateFade();
		if (typeof ResizeObserver === "undefined") return;
		// The box resizes with the body figure; the list with its rows.
		const observer = new ResizeObserver(updateFade);
		observer.observe(el);
		if (el.firstElementChild) observer.observe(el.firstElementChild);
		return () => observer.disconnect();
	}, [updateFade, hasRows]);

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
			<div className="muscle-map flex min-w-0 flex-[3] justify-center [&_svg]:h-auto [&_svg]:max-w-full">
				<BodyMap
					values={body.values}
					view="BOTH"
					monochromeColor={categoryColor.strength}
					labels={body.labels}
					tooltipFields={["group", "sets"]}
					figureWidth={150}
					glow={false}
					showLegend={false}
					onSelectMuscle={({ group }) => setSelected(body.owner[group] ?? null)}
				/>
			</div>
			{/* The body sets the panel height: from sm up the list is taken out of
			    flow (absolute) and scrolls inside that height. Stacked on mobile it
			    just gets a max height. */}
			<div className="relative min-w-0 flex-[2]">
				<div
					ref={scrollRef}
					onScroll={updateFade}
					className="flex max-h-48 flex-col overflow-y-auto py-1 pr-3 [mask-image:linear-gradient(to_bottom,transparent,black_var(--fade-top),black_calc(100%-var(--fade-bottom)),transparent)] sm:absolute sm:inset-0 sm:max-h-none"
					style={
						{
							"--fade-top": fade.top ? "40px" : "0px",
							"--fade-bottom": fade.bottom ? "40px" : "0px",
						} as CSSProperties
					}
				>
					<ul className="my-auto space-y-1" aria-label="Sets per muscle">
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
								{/* Name, bar and set count on one line, bar centred on the text. */}
								<div className="flex items-center gap-2">
									<span className="w-24 shrink-0 truncate">{muscleLabel(muscle)}</span>
									<div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
										<div
											className="h-full rounded-full"
											style={{
												width: `${(value / max) * 100}%`,
												backgroundColor: categoryColor.strength,
											}}
										/>
									</div>
									<span className="text-muted-foreground w-6 shrink-0 text-right font-mono tabular-nums">
										{fmtSets(value)}
									</span>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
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
		<Card className="py-4" aria-label="Muscles worked">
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
