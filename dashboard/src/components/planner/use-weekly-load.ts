import { useMemo } from "react";
import { parseISO } from "date-fns";
import { useWeekObjectivesQuery } from "@/graphql/hooks";
import { useActivities } from "@/lib/queries";
import { toIsoWeek } from "@/lib/plans";
import { computeWeekTotals } from "@/components/calendar/model";
import { usePreview } from "./preview";
import { indexGoals, type Metric, type WeekGoals } from "./objectives";
import { monday, type Week } from "./model";

export type LoadRow = WeekGoals & {
	week: Week;
	actual: Record<Metric, number> | null;
};
export function useWeeklyLoad(weeks: Week[]) {
	const preview = usePreview();
	const saved = useWeekObjectivesQuery(!preview);
	const activities = useActivities();
	const totals = useMemo(
		() => activities.data && computeWeekTotals(activities.data.activities),
		[activities.data],
	);
	const goals = useMemo(() => indexGoals(saved.data ?? []), [saved.data]);
	const today = monday(new Date());
	const rows = useMemo(
		() =>
			weeks.map((week): LoadRow => {
				const t = totals?.get(week.key);
				const goal = preview
					? undefined
					: goals.get(toIsoWeek(parseISO(week.key)));
				return {
					week,
					target: preview?.targets.get(week.key) ?? goal?.target ?? {},
					locked: goal?.locked ?? new Set(),
					actual:
						week.key > today || !totals
							? null
							: {
									distance: t?.runKm ?? 0,
									elevation: t?.runVert ?? 0,
									strength: (t?.weightsH ?? 0) * 60,
									mobility: (t?.mobilityH ?? 0) * 60,
								},
				};
			}),
		[weeks, goals, totals, today, preview],
	);
	return {
		rows,
		ready: !!preview || !!saved.data,
		error: activities.isError
			? "Could not load activities."
			: !preview && saved.isError
				? "Could not load objectives."
				: null,
	};
}
