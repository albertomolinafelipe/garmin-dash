import type { Targets, ObjectiveChange } from "./objectives";
import { createContext, useContext, useState } from "react";
import { addWeeks, startOfISOWeek } from "date-fns";
import type { GeneratedPlannerQuery } from "@/graphql/generated";
import { monday, type blockVariables, type WeekType } from "./model";

export function previewPlan(now = new Date()) {
	const origin = startOfISOWeek(now);
	const date = (offset: number) => monday(addWeeks(origin, offset));
	const periods = ["Transition", "Base", "Precompetition", "Competition"].map(
		(name) => ({ id: name, name }),
	);
	const training_weeks: GeneratedPlannerQuery["training_weeks"] = [];
	function block(
		start: number,
		period: string,
		name: string,
		intention: string,
		types: WeekType[],
	) {
		types.forEach((week_type, i) =>
			training_weeks.push({ start_week: date(start + i), week_type }),
		);
		return {
			id: `block-${start}`,
			period_id: period,
			name,
			intention,
			start_week: date(start),
			end_week: date(start + types.length - 1),
		};
	}
	// Sample kilometres, ascent and minutes of strength and mobility.
	const targets = new Map<string, Targets>();
	function sampleTargets(start: number, values: [number, number][]) {
		values.forEach(([distance, elevation], i) =>
			targets.set(date(start + i), {
				distance,
				elevation,
				strength: distance < 30 ? 45 : 90,
				mobility: distance < 30 ? 60 : 45,
			}),
		);
	}
	sampleTargets(-16, [
		[28, 450],
		[32, 600],
		[36, 800],
		[22, 350],
		[38, 950],
		[42, 1100],
		[26, 400],
		[44, 1400],
		[48, 1600],
		[40, 1250],
		[25, 500],
		[30, 950],
	]);
	sampleTargets(-4, [
		[24, 350],
		[28, 500],
		[18, 200],
		[32, 600],
		[36, 750],
		[40, 900],
		[24, 350],
		[44, 1500],
		[48, 1900],
		[28, 650],
		[52, 2300],
		[58, 2700],
		[34, 950],
		[22, 400],
		[54, 3200],
		[12, 100],
	]);
	sampleTargets(12, [
		[12, 100],
		[18, 150],
		[25, 250],
		[30, 350],
		[34, 400],
		[38, 450],
		[22, 200],
		[42, 550],
		[46, 600],
		[50, 450],
		[30, 200],
		[54, 400],
		[60, 500],
		[40, 250],
		[26, 150],
		[46, 180],
	]);
	const seasons = [
		{
			id: "past",
			name: "Winter trails",
			start_week: date(-16),
			end_week: date(-5),
			training_blocks: [
				block(
					-16,
					"Base",
					"Winter base",
					"Build a routine on rolling trails.",
					["B", "B", "B", "R", "B", "I", "R"],
				),
				block(
					-9,
					"Precompetition",
					"Climbing strength",
					"Practice long climbs at race effort.",
					["I", "S", "S"],
				),
				block(
					-6,
					"Competition",
					"Trail half",
					"Arrive fresh for the final race.",
					["T", "G"],
				),
			],
		},
		{
			id: "current",
			name: "Sierra ultra",
			start_week: date(-4),
			end_week: date(11),
			training_blocks: [
				block(
					-4,
					"Transition",
					"Return to running",
					"Ease back into regular runs after the winter race.",
					["B", "B", "R"],
				),
				block(
					-1,
					"Base",
					"Aerobic base",
					"Build consistency with easy runs and a longer outing on Sundays.",
					["B", "B", "B", "R"],
				),
				block(
					3,
					"Base",
					"Hill strength",
					"Introduce sustained climbs and controlled descents.",
					["I", "B", "R"],
				),
				block(
					6,
					"Precompetition",
					"Mountain terrain",
					"Rehearse race-day terrain, poles and fueling on long days.",
					["S", "S", "R"],
				),
				block(
					9,
					"Competition",
					"Race prep",
					"Reduce volume and keep a little speed before race day.",
					["T", "G"],
				),
			],
		},
		{
			id: "future",
			name: "City marathon",
			start_week: date(12),
			end_week: date(27),
			training_blocks: [
				block(
					12,
					"Transition",
					"Reset",
					"Recover from the ultra before adding volume.",
					["R", "R", "B"],
				),
				block(
					15,
					"Base",
					"Road endurance",
					"Build mileage on flatter routes.",
					["B", "B", "B", "R", "B", "I"],
				),
				block(
					21,
					"Precompetition",
					"Tempo work",
					"Practice marathon pace on tired legs.",
					["S", "R", "I", "S"],
				),
				block(25, "Competition", "Marathon", "Taper for the city course.", [
					"T",
					"T",
					"G",
				]),
			],
		},
	];
	return {
		targets,
		data: {
			seasons,
			training_periods: periods,
			training_weeks,
		} as GeneratedPlannerQuery,
	};
}

export function savePreviewBlock(
	data: GeneratedPlannerQuery,
	vars: ReturnType<typeof blockVariables>,
	id: string,
) {
	const changed = new Set([
		...vars.clear,
		...vars.weeks.map((w) => w.start_week),
	]);
	return {
		...data,
		training_weeks: [
			...data.training_weeks.filter((w) => !changed.has(String(w.start_week))),
			...vars.weeks,
		],
		seasons: data.seasons.map((s) =>
			s.id !== vars.block.season_id
				? s
				: {
						...s,
						training_blocks: [
							...s.training_blocks.filter((b) => b.id !== id),
							{ id, ...vars.changes },
						].sort((a, b) =>
							String(a.start_week).localeCompare(String(b.start_week)),
						),
					},
		),
	};
}

export function usePreviewPlan() {
	const [plan, setPlan] = useState(() => previewPlan());
	return {
		...plan,
		saveObjectives(changes: ObjectiveChange[]) {
			setPlan((p) => {
				const targets = new Map(p.targets);
				for (const { date, metric, value } of changes) {
					const next = { ...targets.get(date) };
					if (value === null) delete next[metric];
					else next[metric] = value;
					targets.set(date, next);
				}
				return { ...p, targets };
			});
		},
		saveBlock(vars: ReturnType<typeof blockVariables>) {
			const id = vars.create ? crypto.randomUUID() : String(vars.id);
			setPlan((p) => ({ ...p, data: savePreviewBlock(p.data, vars, id) }));
		},
		removeBlock(id: string) {
			setPlan((p) => ({
				...p,
				data: {
					...p.data,
					seasons: p.data.seasons.map((s) => ({
						...s,
						training_blocks: s.training_blocks.filter((b) => b.id !== id),
					})),
				},
			}));
		},
		createSeason(season: {
			name: string;
			start_week: string;
			end_week: string;
		}) {
			const row = { ...season, id: crypto.randomUUID(), training_blocks: [] };
			setPlan((p) => ({
				...p,
				data: {
					...p.data,
					seasons: [...p.data.seasons, row].sort((a, b) =>
						String(a.start_week).localeCompare(String(b.start_week)),
					),
				},
			}));
		},
	};
}
export const PreviewContext = createContext<ReturnType<
	typeof usePreviewPlan
> | null>(null);
export function usePreview() {
	return useContext(PreviewContext);
}
