import { parseISO } from "date-fns";
import type {
	GeneratedWeekObjectivesQuery,
	GeneratedWeek_Objectives_Bool_Exp,
	GeneratedWeek_Objectives_Insert_Input,
} from "@/graphql/generated";
import { METRIC_META, toIsoWeek } from "@/lib/plans";
import { activityColors, series } from "@/theme/colors";

export const metrics = [
	"distance",
	"elevation",
	"strength",
	"mobility",
] as const;
export type Metric = (typeof metrics)[number];
export const dimensions = {
	distance: {
		label: "Distance",
		unit: "km",
		sport: "running",
		metric: "distance",
		color: activityColors.running,
	},
	elevation: {
		label: "Elevation",
		unit: "m",
		sport: "running",
		metric: "elevation",
		color: series.activity.vertical,
	},
	strength: {
		label: "Strength",
		unit: "min",
		sport: "strength",
		metric: "duration",
		color: activityColors.strength,
	},
	mobility: {
		label: "Mobility",
		unit: "min",
		sport: "mobility",
		metric: "duration",
		color: activityColors.mobility,
	},
} as const;
export type Targets = Partial<Record<Metric, number>>;
export type ObjectiveChange = {
	date: string;
	metric: Metric;
	value: number | null;
};
export type WeekGoals = { target: Targets; locked: Set<Metric> };
export function indexGoals(
	rows: GeneratedWeekObjectivesQuery["week_objectives"],
) {
	const byWeek = new Map<string, WeekGoals>();
	for (const row of rows) {
		const key = metrics.find(
			(k) =>
				dimensions[k].sport === row.sport &&
				dimensions[k].metric === row.metric,
		);
		if (!key) continue;
		const entry: WeekGoals = byWeek.get(row.week) ?? {
			target: {},
			locked: new Set(),
		};
		const value = METRIC_META[dimensions[key].metric].fromBase(
			Number(row.target),
		);
		entry.target[key] = (entry.target[key] ?? 0) + value;
		if (!row.planner_managed) entry.locked.add(key);
		byWeek.set(row.week, entry);
	}
	return byWeek;
}
export function objectiveVariables(changes: ObjectiveChange[]) {
	const targets: GeneratedWeek_Objectives_Insert_Input[] = [];
	const clear: GeneratedWeek_Objectives_Bool_Exp[] = [];
	for (const change of changes) {
		const week = toIsoWeek(parseISO(change.date));
		const { sport, metric } = dimensions[change.metric];
		if (change.value === null) {
			clear.push({
				week: { _eq: week },
				sport: { _eq: sport },
				metric: { _eq: metric },
			});
			continue;
		}
		targets.push({
			week,
			sport,
			metric,
			target: METRIC_META[metric].toBase(change.value),
			planner_managed: true,
		});
	}
	return { targets, clear };
}

export function amount(metric: Metric, value?: number) {
	if (value === undefined) return "—";
	return metric === "distance" ? Number(value.toFixed(1)) : Math.round(value);
}
