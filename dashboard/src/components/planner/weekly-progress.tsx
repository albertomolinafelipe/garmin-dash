import { METRIC_META, sportIcon } from "@/lib/plans";
import { amount, dimensions, metrics } from "./objectives";
import type { LoadRow } from "./use-weekly-load";

export function WeeklyProgress({ row }: { row: LoadRow }) {
	return (
		<dl
			aria-label="Weekly progress"
			className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs @xl:text-sm @3xl:gap-x-5"
		>
			{metrics.map((key) => {
				const { color, label, unit, sport, metric } = dimensions[key];
				const Icon = sportIcon(sport);
				const MetricIcon =
					sport === "running" ? METRIC_META[metric].icon : null;
				return (
					<div key={key} title={label} className="flex items-center gap-1 @md:gap-1.5">
						<dt className="flex items-center gap-0.5" style={{ color }}>
							<Icon className="size-4" aria-hidden="true" />
							{MetricIcon && (
								<MetricIcon className="size-4" aria-hidden="true" />
							)}
							<span className="sr-only">{label}</span>
						</dt>
						<dd className="whitespace-nowrap tabular-nums">
							{row.actual && `${amount(key, row.actual[key])} / `}
							{amount(key, row.target[key])} {unit}
						</dd>
					</div>
				);
			})}
		</dl>
	);
}
