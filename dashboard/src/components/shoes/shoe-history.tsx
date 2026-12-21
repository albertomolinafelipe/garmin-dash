import { palette, series } from "@/theme/colors";
import { useState } from "react";
import {
	addMonths,
	differenceInCalendarDays,
	eachDayOfInterval,
	endOfMonth,
	format,
	getISODay,
	startOfMonth,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "@/theme/icons";
import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { categoryColor, categoryOf, effectiveSubtype } from "@/lib/activity-types";
import { dayKey } from "@/lib/format";
import type { CalendarActivity } from "@/lib/queries";
import { type Shoe, wearsByDistance } from "@/lib/shoes";
import { cn } from "@/lib/utils";

const vertical = series.activity.vertical;
const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
const panel = "min-h-0 min-w-0 gap-2 px-4 py-3";

interface Props {
	shoe: Shoe;
	// Dated activities for this pair, newest first.
	history: CalendarActivity[];
	activities: CalendarActivity[];
	pairs: Shoe[];
}

function usage(a: CalendarActivity, distance: boolean) {
	return distance ? Number(a.distance_m) / 1000 : Number(a.duration_s) / 3600;
}

function activityGroup(a: CalendarActivity) {
	const category = categoryOf(a.activity_type, a.subtype);
	return category === "hiking"
		? category
		: (effectiveSubtype(a.activity_type, a.subtype) ??
			(category === "skiing" ? a.activity_type : null) ??
			"other");
}

// Include empty days so the time scale doesn't compress breaks in use.
function usageRows({ shoe, history }: Props) {
	const distance = wearsByDistance(shoe.sport);
	const start = new Date(history[history.length - 1].start_time!);
	const interval = { start, end: new Date(history[0].start_time!) };
	const dates = eachDayOfInterval(interval);
	const rows = dates.map((date) => ({
		label: format(date, start.getFullYear() === interval.end.getFullYear() ? "d MMM" : "d MMM yy"),
		amount: 0,
		ascent: 0,
		mountain: 0,
		trail: 0,
	}));
	for (const a of history) {
		const date = new Date(a.start_time!);
		const row = rows[differenceInCalendarDays(date, start)];
		const value = usage(a, distance);
		row.amount += value;
		const group = activityGroup(a);
		if (group === "mountain" || group === "trail") row[group] += value;
		row.ascent += Number(a.elevation_gain_m);
	}
	let amount = distance ? Number(shoe.starting_km) : 0;
	let ascent = 0;
	let mountain = 0;
	let trail = 0;
	return rows.map((row) => {
		amount += row.amount;
		ascent += row.ascent;
		mountain += row.mountain;
		trail += row.trail;
		return {
			label: row.label,
			amount: +amount.toFixed(2),
			ascent: Math.round(ascent),
			mountain: +mountain.toFixed(2),
			trail: +trail.toFixed(2),
		};
	});
}

function formatUsageTick(value: number) {
	return value === 0 ? "" : String(value);
}

function LoadChart(props: Props) {
	const distance = wearsByDistance(props.shoe.sport);
	const color = categoryColor[props.shoe.sport];
	const rows = usageRows(props);
	const monthTicks = rows
		.filter((row, i) => i === 0 || row.label.startsWith("1 "))
		.map((row) => row.label);
	const totals = rows[rows.length - 1];
	const terrains = (["mountain", "trail"] as const).filter((key) => distance && totals[key] > 0);
	const config = {
		amount: { label: distance ? "Distance (km)" : "Time (h)", color },
		ascent: { label: "Ascent (m)", color: vertical },
		mountain: { label: "Mountain (km)", color: terrainColors.mountain },
		trail: { label: "Trail (km)", color: terrainColors.trail },
	};
	return (
		<Card className={cn(panel, "h-64 lg:h-auto lg:flex-1")}>
			<div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
				<span>
					<span style={{ color }}>●</span> {config.amount.label}
				</span>
				{distance && (
					<span>
						<span style={{ color: vertical }}>●</span> {config.ascent.label}
					</span>
				)}
				{terrains.map((key) => (
					<span key={key} className="capitalize">
						<span style={{ color: config[key].color }}>●</span> {key}{" "}
						<span className="normal-case tabular-nums">{number.format(totals[key])} km</span>
					</span>
				))}
			</div>
			<ChartContainer className="aspect-auto min-h-0 w-full flex-1" config={config}>
				<ComposedChart data={rows} margin={{ top: 6 }}>
					<defs>
						{(["amount", "ascent"] as const).map((key) => (
							<linearGradient key={key} id={`shoe-${key}`} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={config[key].color} stopOpacity={0.35} />
								<stop offset="100%" stopColor={config[key].color} stopOpacity={0.02} />
							</linearGradient>
						))}
					</defs>
					<CartesianGrid strokeDasharray="3 3" vertical={false} />
					<XAxis
						dataKey="label"
						ticks={monthTicks}
						tickFormatter={(label: string) => label.split(" ")[1]}
						minTickGap={18}
						tickLine={false}
						axisLine={false}
					/>
					<YAxis
						yAxisId="amount"
						width={44}
						tickFormatter={formatUsageTick}
						tickLine={false}
						axisLine={false}
					/>
					{distance && (
						<YAxis
							yAxisId="ascent"
							orientation="right"
							width={50}
							tickFormatter={formatUsageTick}
							tickLine={false}
							axisLine={false}
						/>
					)}
					<ChartTooltip content={<ChartTooltipContent />} />
					<Area
						dataKey="amount"
						yAxisId="amount"
						stroke={color}
						fill="url(#shoe-amount)"
						type="monotone"
						strokeWidth={2}
						dot={rows.length === 1 ? { r: 3 } : false}
						activeDot={{ r: 3 }}
						isAnimationActive={false}
					/>
					{distance && (
						<Area
							dataKey="ascent"
							yAxisId="ascent"
							stroke={vertical}
							fill="url(#shoe-ascent)"
							type="monotone"
							strokeWidth={2}
							dot={rows.length === 1 ? { r: 3 } : false}
							activeDot={{ r: 3 }}
							isAnimationActive={false}
						/>
					)}
					{terrains.map((key) => (
						<Line
							key={key}
							dataKey={key}
							yAxisId="amount"
							stroke={config[key].color}
							strokeDasharray="5 3"
							strokeWidth={2}
							type="monotone"
							dot={rows.length === 1 ? { r: 3 } : false}
							isAnimationActive={false}
						/>
					))}
				</ComposedChart>
			</ChartContainer>
		</Card>
	);
}

function Rotation({
	history,
	shoe,
	pairs,
	activities,
	month,
	select,
}: Props & { month: Date; select: (month: Date) => void }) {
	const distance = wearsByDistance(shoe.sport);
	const unit = distance ? "km" : "h";
	const ids = new Set(pairs.map((pair) => String(pair.id)));
	const year = month.getFullYear();
	const years = [...new Set([year, ...history.map((a) => new Date(a.start_time!).getFullYear())])].sort(
		(a, b) => b - a,
	);
	const rows = Array.from({ length: 12 }, (_, i) => ({ date: new Date(year, i), own: 0, total: 0 }));
	// Starting mileage has no date. Compare only logged use, including retired pairs.
	for (const a of activities) {
		if (!a.start_time || !ids.has(String(a.shoe_id))) continue;
		const date = new Date(a.start_time);
		if (date.getFullYear() !== year) continue;
		const row = rows[date.getMonth()];
		row.total += usage(a, distance);
		if (String(a.shoe_id) === String(shoe.id)) row.own += usage(a, distance);
	}
	return (
		<Card className={cn(panel, "min-h-36 lg:min-h-0 lg:flex-[1.3]")}>
			<h2 className="text-sm font-medium">
				Share of {shoe.sport} {distance ? "distance" : "time"} ·{" "}
				<select
					aria-label="Usage year"
					className="bg-card"
					value={year}
					onChange={(event) => select(new Date(Number(event.target.value), month.getMonth()))}
				>
					{years.map((y) => (
						<option key={y}>{y}</option>
					))}
				</select>
			</h2>
			<div className="grid flex-1 grid-cols-6 grid-rows-2 gap-1">
				{rows.map(({ date, own, total }) => {
					const percent = total ? Math.round((100 * own) / total) : null;
					return (
						<button
							key={date.getMonth()}
							type="button"
							aria-pressed={month.getMonth() === date.getMonth()}
							onClick={() => select(date)}
							title={`${format(date, "MMM yyyy")} · ${number.format(own)} of ${number.format(total)} ${unit}`}
							className="bg-muted/40 hover:bg-accent aria-pressed:border-foreground/50 relative flex flex-col items-center justify-center overflow-hidden rounded-md border border-transparent text-xs tabular-nums"
						>
							<span
								className="absolute inset-x-0 bottom-0 opacity-30"
								style={{ height: `${percent ?? 0}%`, background: categoryColor[shoe.sport] }}
							/>
							<span className="text-muted-foreground relative text-[10px]">{format(date, "MMM")}</span>
							<span className="relative font-medium">{percent == null ? "—" : `${percent}%`}</span>
						</button>
					);
				})}
			</div>
		</Card>
	);
}

function Calendar({
	shoe,
	history,
	month,
	select,
}: Props & { month: Date; select: (month: Date) => void }) {
	const distance = wearsByDistance(shoe.sport);
	const days = new Map<string, number>();
	for (const a of history) {
		const key = dayKey(new Date(a.start_time!));
		days.set(key, (days.get(key) ?? 0) + usage(a, distance));
	}
	const peak = Math.max(...days.values());
	const first = startOfMonth(new Date(history[history.length - 1].start_time!));
	const last = startOfMonth(new Date(history[0].start_time!));
	const dates = eachDayOfInterval({ start: month, end: endOfMonth(month) });
	const active = dates.filter((date) => days.has(dayKey(date)));
	const total = active.reduce((sum, date) => sum + (days.get(dayKey(date)) ?? 0), 0);
	return (
		<Card className={cn(panel, "h-72 lg:h-auto")}>
			<div className="flex items-center justify-between">
				<Button
					size="icon"
					variant="ghost"
					className="size-6"
					aria-label="Previous month"
					disabled={month <= first}
					onClick={() => select(addMonths(month, -1))}
				>
					<ChevronLeft />
				</Button>
				<h2 className="text-sm font-medium">{format(month, "MMMM yyyy")}</h2>
				<Button
					size="icon"
					variant="ghost"
					className="size-6"
					aria-label="Next month"
					disabled={month >= last}
					onClick={() => select(addMonths(month, 1))}
				>
					<ChevronRight />
				</Button>
			</div>
			<div className="text-muted-foreground grid grid-cols-7 text-center text-[10px]">
				{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
					<span key={d}>{d}</span>
				))}
			</div>
			<div className="grid min-h-0 flex-1 grid-cols-7 grid-rows-6 gap-1">
				{dates.map((date) => {
					const key = dayKey(date);
					const value = days.get(key);
					return (
						<span
							key={key}
							className={cn(
								"relative grid place-items-center rounded text-xs tabular-nums",
								value == null ? "text-muted-foreground" : "font-bold",
							)}
							style={{ gridColumn: getISODay(date) }}
							title={`${format(date, "d MMM yyyy")} · ${number.format(value ?? 0)} ${distance ? "km" : "h"}`}
						>
							{value != null && (
								<span
									className="absolute inset-0 rounded"
									style={{
										background: categoryColor[shoe.sport],
										opacity: peak ? 0.23 + (0.46 * value) / peak : 0.3,
									}}
								/>
							)}
							<span className="relative">{date.getDate()}</span>
						</span>
					);
				})}
			</div>
			<p className="text-muted-foreground text-center text-xs">
				{active.length} active {active.length === 1 ? "day" : "days"} · {number.format(total)}{" "}
				{distance ? "km" : "h"}
			</p>
		</Card>
	);
}

const terrainColors: Record<string, string> = { ...series.terrain, road: categoryColor.running };

function Breakdown({ shoe, history }: Props) {
	const distance = wearsByDistance(shoe.sport);
	const groups = new Map<string, number>();
	let total = 0;
	for (const a of history) {
		const label = activityGroup(a);
		const value = usage(a, distance);
		groups.set(label, (groups.get(label) ?? 0) + value);
		total += value;
	}
	const rows = [...groups]
		.sort((a, b) => b[1] - a[1])
		.map(([label, value], i) => ({
			label: label.replaceAll("_", " "),
			value,
			percent: total ? (100 * value) / total : 0,
			color: terrainColors[label] ?? [palette.waveAqua2, palette.autumnYellow, palette.oniViolet, palette.dragonBlue, palette.sakuraPink][i % 5],
		}));
	return (
		<Card className={cn(panel, "justify-center lg:flex-1")}>
			<h2 className="text-sm font-medium">
				{shoe.sport === "running" ? "Terrain" : "Activity mix"}{" "}
				<span className="text-muted-foreground text-xs font-normal">
					· by {distance ? "distance" : "time"}
				</span>
			</h2>
			<div className="bg-muted flex h-2.5 shrink-0 gap-0.5 overflow-hidden rounded-full">
				{rows.map((row) => (
					<span key={row.label} style={{ width: `${row.percent}%`, background: row.color }} />
				))}
			</div>
			<div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums">
				{rows.map((row) => (
					<span
						key={row.label}
						className="capitalize"
						title={`${number.format(row.value)} ${distance ? "km" : "h"}`}
					>
						<span style={{ color: row.color }}>●</span> {row.label}{" "}
						<span className="text-muted-foreground">{Math.round(row.percent)}%</span>
					</span>
				))}
			</div>
		</Card>
	);
}

export function ShoeHistory(props: Props) {
	const [selected, setSelected] = useState<Date | null>(null);
	if (!props.history.length)
		return (
			<Card className="text-muted-foreground flex-1 items-center justify-center text-sm">
				No activities recorded in this pair yet.
			</Card>
		);
	const month = selected ?? startOfMonth(new Date(props.history[0].start_time!));
	return (
		<>
			<LoadChart {...props} />
			<div className="grid min-h-0 gap-4 sm:grid-cols-[1.25fr_1fr] lg:min-h-64 lg:flex-[1.15] lg:grid-rows-1">
				<div className="flex min-h-0 flex-col gap-4">
					<Rotation {...props} month={month} select={setSelected} />
					<Breakdown {...props} />
				</div>
				<Calendar {...props} month={month} select={setSelected} />
			</div>
		</>
	);
}
