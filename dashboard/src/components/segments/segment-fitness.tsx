import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { CartesianGrid, ComposedChart, Line, Scatter, XAxis, YAxis } from "recharts";

import { type ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { LOCALE, fmtDay } from "@/lib/format";
import { niceTicks } from "@/lib/nice-ticks";
import { metresPerBeat, rollingMean } from "@/lib/segment-stats";
import { fmtEffortTime, type Segment, type SegmentEffort } from "@/lib/segments";

// Fitness on a segment over time: every effort as a dot of its metres per
// heartbeat (higher is fitter), and a rolling average through them so the
// direction shows past the day-to-day noise. Clicking a dot opens its activity.

// Efforts averaged into each point of the line: itself and two either side.
const ROLLING_WINDOW = 5;

const fmtMonth = (t: number) =>
	new Date(t).toLocaleDateString(LOCALE, { month: "short", year: "2-digit" });

export function SegmentFitness({
	efforts,
	segment,
	color,
}: {
	efforts: readonly SegmentEffort[];
	segment: Segment;
	color: string;
}) {
	const navigate = useNavigate();
	const rows = useMemo(() => {
		const length = Number(segment.length_m);
		const measured = [...efforts]
			.sort((a, b) => a.started_at.localeCompare(b.started_at))
			.flatMap((effort) => {
				const mpb = metresPerBeat(effort, length);
				return mpb == null
					? []
					: [{ effort, t: new Date(effort.started_at).getTime(), mpb }];
			});
		const avg = rollingMean(
			measured.map((r) => r.mpb),
			ROLLING_WINDOW,
		);
		return measured.map((r, i) => ({ ...r, avg: avg[i] }));
	}, [efforts, segment.length_m]);

	if (rows.length < 2)
		return (
			<p className="text-muted-foreground text-sm">
				Fitness needs heart rate on at least two efforts.
			</p>
		);

	const config = {
		mpb: { label: "m/beat", color },
		avg: { label: "Rolling average", color },
	} satisfies ChartConfig;
	const values = rows.map((r) => r.mpb);
	const y = niceTicks(Math.min(...values), Math.max(...values));

	return (
		// Fills its parent's height.
		<div className="flex h-full flex-col">
			<ChartContainer config={config} className="aspect-auto min-h-0 w-full flex-1">
				<ComposedChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
					<CartesianGrid strokeDasharray="3 3" vertical={false} />
					<XAxis
						dataKey="t"
						type="number"
						scale="time"
						domain={["dataMin", "dataMax"]}
						tickFormatter={fmtMonth}
						tickLine={false}
						axisLine={false}
						minTickGap={40}
						tickMargin={8}
					/>
					<YAxis
						domain={y.domain}
						ticks={y.ticks}
						tickFormatter={(v) => Number(v).toFixed(y.decimals)}
						tickLine={false}
						axisLine={false}
						width={44}
					/>
					<ChartTooltip
						cursor={false}
						content={({ active, payload }) => {
							const row = payload?.[0]?.payload as (typeof rows)[number] | undefined;
							if (!active || !row) return null;
							return (
								<div className="bg-popover text-popover-foreground grid gap-0.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-md">
									<span className="font-medium">
										{row.effort.activity.name ?? fmtDay(row.effort.started_at)}
									</span>
									<span className="text-muted-foreground">{fmtDay(row.effort.started_at)}</span>
									<span className="font-mono tabular-nums">{row.mpb.toFixed(2)} m/beat</span>
									<span className="text-muted-foreground font-mono tabular-nums">
										{fmtEffortTime(row.effort.elapsed_s)} at {Math.round(row.effort.avg_hr ?? 0)} bpm
									</span>
								</div>
							);
						}}
					/>
					{rows.length >= 3 && (
						<Line
							dataKey="avg"
							type="monotone"
							stroke={color}
							strokeWidth={2}
							dot={false}
							activeDot={false}
							isAnimationActive={false}
						/>
					)}
					<Scatter
						dataKey="mpb"
						fill={color}
						fillOpacity={0.45}
						isAnimationActive={false}
						className="cursor-pointer"
						onClick={(data) => {
							const row = (data as { payload?: (typeof rows)[number] }).payload;
							if (row) navigate(`/activities/${row.effort.activity.id}`);
						}}
					/>
				</ComposedChart>
			</ChartContainer>
		</div>
	);
}
