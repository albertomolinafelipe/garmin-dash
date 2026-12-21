import {
	addDays,
	addWeeks,
	differenceInCalendarISOWeeks,
	format,
	parseISO,
	startOfISOWeek,
} from "date-fns";
import type { GeneratedPlannerQuery } from "@/graphql/generated";

export const weekTypes = {
	B: "Base",
	I: "Intensity",
	R: "Recovery",
	S: "Specificity",
	T: "Taper",
	G: "Goal",
} as const;
export type WeekType = keyof typeof weekTypes;
export type Period = { id: string; name: string };
export type Block = {
	id?: string;
	name: string;
	period: Period;
	start: number;
	end: number;
	intention: string;
};
export type Season = {
	id: string;
	name: string;
	start: number;
	end: number;
	current: boolean;
	upcoming: boolean;
};
export type Week = {
	index: number;
	key: string;
	number: string;
	start: string;
	end: string;
	range: string;
	season: Season;
	type?: WeekType;
	today: boolean;
};
export function contains(block: Pick<Block, "start" | "end">, index: number) {
	return block.start <= index && index <= block.end;
}
export function monday(date: Date) {
	return format(startOfISOWeek(date), "yyyy-MM-dd");
}

// Indexes are for navigating the feed only. Persist actual Mondays, including
// when there is a gap between seasons or a block changes length.
export function buildPlanner(data: GeneratedPlannerQuery, now = new Date()) {
	const today = monday(now);
	const periods = data.training_periods.map((p) => ({
		id: String(p.id),
		name: p.name,
	}));
	const assignments = new Map(
		data.training_weeks.map((w) => [
			String(w.start_week),
			w.week_type as WeekType,
		]),
	);
	const weeks: Week[] = [];
	const blocks: Block[] = [];
	const groups = new Map<string, Week[]>();
	const seasons = data.seasons.map((row) => {
		const first = parseISO(String(row.start_week));
		const start = weeks.length;
		const indexOf = (date: unknown) =>
			start + differenceInCalendarISOWeeks(parseISO(String(date)), first);
		const season: Season = {
			id: String(row.id),
			name: row.name,
			start,
			end: indexOf(row.end_week),
			current: String(row.start_week) <= today && today <= String(row.end_week),
			upcoming: String(row.start_week) > today,
		};
		for (let index = start; index <= season.end; index++) {
			const date = addWeeks(first, index - start);
			const key = monday(date);
			const from = format(date, "d MMM"),
				to = format(addDays(date, 6), "d MMM");
			const week = {
				index,
				key,
				number: format(date, "'W'II"),
				start: from,
				end: to,
				range: `${from} – ${to}`,
				season,
				type: assignments.get(key),
				today: key === today,
			};
			weeks.push(week);
			const month = format(date, "MM/yy");
			if (!groups.has(month)) groups.set(month, []);
			groups.get(month)!.push(week);
		}
		for (const b of row.training_blocks) {
			blocks.push({
				id: String(b.id),
				name: b.name,
				intention: b.intention ?? "",
				period: periods.find((p) => p.id === String(b.period_id))!,
				start: indexOf(b.start_week),
				end: indexOf(b.end_week),
			});
		}
		return season;
	});
	const initial =
		weeks.find((w) => w.today) ??
		weeks.find((w) => w.season.upcoming) ??
		weeks.at(-1);
	return {
		weeks,
		blocks,
		seasons,
		periods,
		initial,
		months: Array.from(groups, ([name, items]) => ({ name, items })),
	};
}
export type PlannerModel = ReturnType<typeof buildPlanner>;

export function blockVariables(
	block: Block,
	weeks: Week[],
	edits: Record<string, WeekType | "">,
) {
	const changes = {
		name: block.name.trim(),
		intention: block.intention.trim() || null,
		period_id: block.period.id,
		start_week: weeks[block.start].key,
		end_week: weeks[block.end].key,
	};
	const assignments: { start_week: string; week_type: WeekType }[] = [];
	const clear: string[] = [];
	for (const week of weeks.slice(block.start, block.end + 1)) {
		const type = edits[week.key];
		if (type === undefined || type === (week.type ?? "")) continue;
		if (type) assignments.push({ start_week: week.key, week_type: type });
		else clear.push(week.key);
	}
	return {
		create: !block.id,
		id: block.id ?? 0,
		block: { ...changes, season_id: weeks[block.start].season.id },
		changes,
		weeks: assignments,
		clear,
	};
}

export type WeekRace = { name: string; past: boolean };
// Keep the marker bright until the last race of the week has passed.
export function groupRaces(
	races: ReadonlyArray<{ date: unknown; name: string }>,
	now = new Date(),
) {
	const today = format(now, "yyyy-MM-dd");
	const groups = new Map<string, WeekRace>();
	for (const race of races) {
		const date = String(race.date);
		const key = monday(parseISO(date));
		const previous = groups.get(key);
		groups.set(key, {
			name: previous ? previous.name + " · " + race.name : race.name,
			past: date < today && (previous?.past ?? true),
		});
	}
	return groups;
}
export function raceTone(past: boolean) {
	return past ? "text-muted-foreground grayscale" : "text-race";
}
