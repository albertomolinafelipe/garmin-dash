import { GRADE_BANDS } from "@/lib/grade";
import { cn } from "@/lib/utils";

// Colour key for grade-coloured routes and profiles, flat to steep: one
// segmented bar with each threshold written once, under the join between two
// colours, and a single "%" at the end -- rather than a swatch and a range
// label per band. Each segment still carries its full range as a tooltip.
export function GradeLegend({ className }: { className?: string }) {
	return (
		<div
			role="img"
			aria-label={`Grade: ${GRADE_BANDS.map((b) => b.label).join(", ")}`}
			className={cn(
				"text-muted-foreground flex items-start gap-1 text-[10px] leading-none tabular-nums",
				className,
			)}
		>
			<div className="flex">
				{GRADE_BANDS.map((band, i) => (
					<div
						key={band.label}
						title={band.label}
						className="relative w-5 pb-3"
					>
						<div
							className={cn(
								"h-1.5",
								i === 0 && "rounded-l-full",
								i === GRADE_BANDS.length - 1 && "rounded-r-full",
							)}
							style={{ backgroundColor: band.color }}
						/>
						{i > 0 && (
							<span className="absolute top-2.5 left-0 -translate-x-1/2">
								{band.min}
							</span>
						)}
					</div>
				))}
			</div>
			<span className="pt-2.5">%</span>
		</div>
	);
}
