import {
	addDays,
	addWeeks,
	differenceInCalendarWeeks,
	format,
	startOfISOWeek,
} from "date-fns";

import { blockColors as colors } from "@/theme/colors";
export { colors };

export function blockStyle(token: (typeof colors)[keyof typeof colors]) {
	const accent = `var(--${token})`;
	return {
		color: `color-mix(in srgb, ${accent} 70%, var(--foreground))`,
		backgroundColor: `color-mix(in srgb, ${accent} 16%, var(--background))`,
		borderColor: `color-mix(in srgb, ${accent} 55%, var(--background))`,
	};
}
export type Block = {
	name: string;
	type: keyof typeof colors;
	start: number;
	end: number;
	intention: string;
};
// Inclusive week offsets in the sample season, not calendar week numbers.
const template: Block[] = [
	{
		name: "Aerobic base",
		type: "Base",
		start: 0,
		end: 4,
		intention:
			"Build consistency with easy runs and a longer outing on Sundays.",
	},
	{
		name: "Reset",
		type: "Recovery",
		start: 5,
		end: 5,
		intention: "Keep runs short and leave the weekend free.",
	},
	{
		name: "Hill strength",
		type: "Build",
		start: 6,
		end: 9,
		intention: "Introduce sustained climbs and controlled descents.",
	},
	{
		name: "Trail endurance",
		type: "Build",
		start: 11,
		end: 13,
		intention: "Extend time on feet and practice fueling on the move.",
	},
	{
		name: "Easy week",
		type: "Recovery",
		start: 14,
		end: 14,
		intention: "Recover from the tune-up race.",
	},
	{
		name: "Mountain terrain",
		type: "Specific",
		start: 15,
		end: 18,
		intention: "Rehearse race-day terrain, poles and kit in the Sierra.",
	},
	{
		name: "Race prep",
		type: "Taper",
		start: 19,
		end: 20,
		intention: "Reduce volume and keep a little speed before race day.",
	},
];
// Extend the opening block to the first Monday of December without moving later weeks.
const monday = new Date(2026, 11, 7);
export const today = Math.max(
	0,
	differenceInCalendarWeeks(startOfISOWeek(new Date()), monday, {
		weekStartsOn: 1,
	}),
);
export const seasons = [
	{ name: "Sierra ultra", start: 0, end: today + 21 },
	{ name: "City marathon", start: today + 22, end: today + 52 },
];
export const sample: Block[] = [
	...template.map((b) => ({
		...b,
		start: b.start === 0 ? 0 : today + b.start,
		end: today + b.end,
	})),
	...template.slice(0, 3).map((b, i) => ({
		...b,
		start: b.start + seasons[1].start,
		end: b.end + seasons[1].start,
		...(i === 2
			? {
					name: "Tempo work",
					intention: "Build controlled efforts on flat routes.",
				}
			: {}),
	})),
];
function calendarWeek(index: number) {
	const date = addWeeks(monday, index);
	const sunday = addDays(date, 6);
	return {
		index,
		number: format(date, "'W'II"),
		monthYear: format(date, "MM/yy"),
		start: format(date, "d MMM"),
		end: format(sunday, "d MMM"),
		range: `${format(date, "d MMM")} – ${format(sunday, "d MMM")}`,
		key: format(date, "yyyy-MM-dd"),
	};
}
export const weeks = seasons.flatMap((season) =>
	Array.from({ length: season.end - season.start + 1 }, (_, offset) => ({
		...calendarWeek(season.start + offset),
		season,
	})),
);
export type Week = (typeof weeks)[number];
export const months = [...new Set(weeks.map((w) => w.monthYear))].map(
	(name) => ({ name, items: weeks.filter((w) => w.monthYear === name) }),
);
export function contains(block: Pick<Block, "start" | "end">, index: number) {
	return block.start <= index && index <= block.end;
}
