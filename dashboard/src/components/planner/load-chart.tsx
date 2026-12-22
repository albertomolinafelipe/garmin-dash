import type { CSSProperties } from "react";
import {
	Tooltip,
	TooltipTrigger,
	TooltipContent,
} from "@/components/ui/tooltip";
import { amount, dimensions, type Metric } from "./objectives";
import type { LoadRow } from "./use-weekly-load";

function formatValue(metric: Metric, value: number) {
	return amount(metric, value) + " " + dimensions[metric].unit;
}
function ceiling(peak: number) {
	const step = 10 ** Math.floor(Math.log10(Math.max(1, peak))) / 2;
	return Math.max(1, Math.ceil(peak / (step * 2))) * step * 2;
}

export function LoadChart({
	rows,
	grid,
	selected,
	jump,
}: {
	rows: LoadRow[];
	grid: CSSProperties;
	selected: number;
	jump: (index: number) => void;
}) {
	const metrics = ["distance", "elevation"] as const;
	function scale(metric: Metric) {
		return ceiling(
			Math.max(
				...rows.map((r) =>
					Math.max(r.actual?.[metric] ?? 0, r.target?.[metric] ?? 0),
				),
			),
		);
	}
	const maximums = metrics.map(scale);
	return (
		<section
			aria-label="Running load"
			className="mt-5 grid grid-cols-[var(--label-width)_minmax(0,1fr)]"
		>
			<div className="flex flex-col justify-center gap-2 pr-1 text-xs">
				<h3 className="text-sm font-semibold">Running</h3>
				<div className="flex flex-col gap-1.5 text-muted-foreground">
					{metrics.map((metric) => (
						<span key={metric} className="flex items-center gap-1.5">
							<span
								className="size-2.5 shrink-0 rounded-xs"
								style={{ backgroundColor: dimensions[metric].color }}
							/>
							{dimensions[metric].label}({dimensions[metric].unit})
						</span>
					))}
				</div>
			</div>
			<div className="relative grid h-32" style={grid}>
				{[0, 0.5, 1].map((tick) => (
					<div
						key={tick}
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 border-t border-border/70"
						style={{ bottom: tick * 100 + "%" }}
					/>
				))}
				<svg
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
					stroke={dimensions.distance.color}
					strokeWidth="1.5"
					opacity="0.7"
				>
					{rows.map(({ week, target }, i) => {
						const next = rows[i + 1]?.target.distance;
						if (target.distance === undefined || next === undefined)
							return null;
						// Centre of the distance column: 8% padding + half of 3/5 of the inner width.
						const x = (index: number) =>
							(100 * (index + 0.332)) / rows.length + "%";
						const y = (value: number) => 100 * (1 - value / maximums[0]) + "%";
						return (
							<line
								key={week.key}
								x1={x(i)}
								x2={x(i + 1)}
								y1={y(target.distance)}
								y2={y(next)}
							/>
						);
					})}
				</svg>
				{rows.map(({ week, actual, target }) => {
					const details = metrics.map((metric) => {
						const goal = target?.[metric];
						return [
							actual && "Actual " + formatValue(metric, actual[metric]),
							goal === undefined
								? "No objective"
								: "Objective " + formatValue(metric, goal),
						]
							.filter(Boolean)
							.join(" · ");
					});
					return (
						<Tooltip key={week.key}>
							<TooltipTrigger asChild>
								<button
									type="button"
									className="relative grid h-full min-w-0 px-[8%] cursor-pointer rounded-sm hover:bg-muted/50 aria-pressed:bg-muted/50 focus-visible:ring-1 grid-cols-[3fr_2fr]"
									aria-label={`${week.number} · ${details.join(" · ")}`}
									aria-pressed={week.index === selected}
									onClick={() => jump(week.index)}
								>
									{metrics.map((metric, index) => {
										const goal = target?.[metric];
										const height = (value: number) =>
											(100 * value) / maximums[index] + "%";
										return (
											<span
												key={metric}
												className="relative h-full min-w-0"
												style={{
													color: dimensions[metric].color,
												}}
											>
												{goal !== undefined && (
													<span
														aria-hidden="true"
														data-objective={metric}
														className={`absolute left-1/2 z-20 -translate-x-1/2 translate-y-1/2 rounded-full bg-current ring-1 ring-card ${metric === "distance" ? "size-1.5" : "h-0.5 w-full max-w-3"}`}
														style={{ bottom: height(goal) }}
													/>
												)}
												{actual && actual[metric] > 0 && (
													<span
														className="absolute inset-x-[23%] bottom-0 z-[1] rounded-t-xs inset-ring inset-ring-current bg-linear-to-b from-current from-5% to-current/20"
														style={{
															height: height(actual[metric]),
															opacity: metric === "elevation" ? 0.65 : 1,
														}}
													/>
												)}
											</span>
										);
									})}
								</button>
							</TooltipTrigger>
							<TooltipContent
								sideOffset={4}
								className="grid gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-foreground shadow-xl [&_svg]:hidden"
							>
								<div className="font-semibold">
									{week.number} · {week.range}
								</div>
								{metrics.map((metric) => (
									<div
										key={metric}
										className="flex items-center gap-1.5 tabular-nums"
									>
										<span
											className="size-2.5 shrink-0 rounded-xs"
											style={{ backgroundColor: dimensions[metric].color }}
										/>
										{dimensions[metric].label} ·{" "}
										{actual && `${amount(metric, actual[metric])} / `}
										{amount(metric, target?.[metric])} {dimensions[metric].unit}
									</div>
								))}
							</TooltipContent>
						</Tooltip>
					);
				})}
			</div>
			<div className="col-start-2 mt-1 flex justify-between text-xs text-muted-foreground">
				<span>{rows[0].week.number}</span>
				{rows.length > 1 && <span>{rows[rows.length - 1].week.number}</span>}
			</div>
		</section>
	);
}
