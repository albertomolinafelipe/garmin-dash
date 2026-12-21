import { series } from "@/theme/colors";
import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { type ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { niceTicks } from "@/lib/nice-ticks";
import type { SamplePoint } from "@/lib/samples";
import { cn } from "@/lib/utils";

// The segment's elevation against distance from its start, read from one
// effort's samples. Hovering reports the sample index so the page can put a
// marker on the map.

// The activity page's elevation colour.
const ELEVATION = series.activity.elevation;

const config = {
	elevation: { label: "Elevation", color: ELEVATION },
} satisfies ChartConfig;

export function SegmentElevation({
	points,
	onHover,
	className,
}: {
	points: readonly SamplePoint[];
	onHover?: (index: number | null) => void;
	// Sizing; defaults to a fixed 10rem height.
	className?: string;
}) {
	// Distance from the segment start, so the axis reads 0 → length.
	const rows = useMemo(() => {
		const d0 = points[0]?.d ?? 0;
		return points.map((p, index) => ({ index, km: p.d - d0, elevation: p.elevation }));
	}, [points]);
	const elevations = rows.flatMap((r) => (r.elevation == null ? [] : [r.elevation]));
	if (elevations.length < 2) return null;
	const lo = Math.min(...elevations);
	const hi = Math.max(...elevations);
	// At least 20 m of range, so a flat segment doesn't look like a wall.
	const pad = Math.max(0, (20 - (hi - lo)) / 2);
	const y = niceTicks(lo - pad, hi + pad);

	return (
		<ChartContainer config={config} className={cn("aspect-auto h-40 w-full", className)}>
			<AreaChart
				data={rows}
				margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
				onMouseMove={(state) => {
					const index = state?.activeTooltipIndex;
					onHover?.(index == null ? null : Number(index));
				}}
				onMouseLeave={() => onHover?.(null)}
			>
				<defs>
					<linearGradient id="segment-elevation" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor={ELEVATION} stopOpacity={0.35} />
						<stop offset="100%" stopColor={ELEVATION} stopOpacity={0.03} />
					</linearGradient>
				</defs>
				<CartesianGrid strokeDasharray="3 3" vertical={false} />
				<XAxis
					dataKey="km"
					type="number"
					domain={[0, "dataMax"]}
					tickFormatter={(km) => `${Number(km).toFixed(1)} km`}
					tickLine={false}
					axisLine={false}
					minTickGap={40}
					tickMargin={8}
				/>
				<YAxis
					domain={y.domain}
					ticks={y.ticks}
					tickFormatter={(m) => `${Number(m).toFixed(y.decimals)} m`}
					tickLine={false}
					axisLine={false}
					width={52}
				/>
				<ChartTooltip
					content={({ active, payload }) => {
						const row = payload?.[0]?.payload as (typeof rows)[number] | undefined;
						if (!active || !row || row.elevation == null) return null;
						return (
							<div className="bg-popover text-popover-foreground flex gap-3 rounded-lg border px-2.5 py-1.5 text-xs shadow-md">
								<span className="text-muted-foreground tabular-nums">{row.km.toFixed(2)} km</span>
								<span className="font-mono font-medium tabular-nums">
									{Math.round(row.elevation)} m
								</span>
							</div>
						);
					}}
				/>
				<Area
					type="monotone"
					dataKey="elevation"
					stroke={ELEVATION}
					strokeWidth={1.5}
					fill="url(#segment-elevation)"
					dot={false}
					isAnimationActive={false}
					connectNulls
				/>
			</AreaChart>
		</ChartContainer>
	);
}
