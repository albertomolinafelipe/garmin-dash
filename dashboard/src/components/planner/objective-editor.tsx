import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, ChevronsRight } from "@/theme/icons";
import { weekColors } from "@/theme/colors";
import { weekTypes } from "./model";
import {
	dimensions,
	metrics,
	type Metric,
	type Targets,
	type ObjectiveChange,
} from "./objectives";
import type { LoadRow } from "./use-weekly-load";

function navigate(
	event: KeyboardEvent<HTMLInputElement>,
	row: number,
	col: number,
) {
	const move: Record<string, [number, number]> = {
		ArrowRight: [0, 1],
		ArrowLeft: [0, -1],
		ArrowUp: [-1, 0],
		ArrowDown: [1, 0],
		Enter: [1, 0],
	};
	const delta = move[event.key];
	if (!delta) return;
	event.preventDefault();
	const next = event.currentTarget.form?.querySelector<HTMLInputElement>(
		`[data-cell="${row + delta[0]}-${col + delta[1]}"]`,
	);
	next?.focus();
	next?.select();
}

export function useObjectiveDraft(rows: LoadRow[]) {
	const [edited, setEdited] = useState<Record<string, Targets>>({});
	const draft = rows.map(({ week, target }) => edited[week.key] ?? target);
	function put(
		cols: number[],
		keys: readonly Metric[],
		source: (metric: Metric) => number | undefined,
	) {
		const updated = { ...edited };
		for (const col of cols) {
			const { week, locked } = rows[col];
			const next = { ...draft[col] };
			for (const key of keys) if (!locked.has(key)) next[key] = source(key);
			updated[week.key] = next;
		}
		setEdited(updated);
	}
	const changes: ObjectiveChange[] = [];
	for (const [index, row] of rows.entries())
		for (const metric of metrics) {
			const value = draft[index][metric];
			if (!row.locked.has(metric) && value !== row.target[metric])
				changes.push({ date: row.week.key, metric, value: value ?? null });
		}
	const invalid = changes.some(
		({ value }) => value !== null && (!Number.isFinite(value) || value <= 0),
	);
	return { rows, draft, put, changes, invalid };
}
export function ObjectiveGrid({
	rows,
	draft,
	put,
}: ReturnType<typeof useObjectiveDraft>) {
	return (
		<>
			<div className="min-w-0 overflow-x-auto">
				<table className="w-full text-sm tabular-nums">
					<thead>
						<tr>
							<th className="sticky left-0 z-10 bg-card px-2 text-left font-medium">
								Week
							</th>
							{rows.map(({ week }, i) => (
								<th
									key={week.key}
									className="min-w-24 p-2 font-medium"
									title={week.range}
								>
									<div className="flex items-center justify-center gap-1">
										{week.number}
										<span
											style={{
												color: week.type
													? `var(--${weekColors[week.type]})`
													: undefined,
											}}
											title={week.type ? weekTypes[week.type] : "Unassigned"}
										>
											{week.type ?? "—"}
										</span>
										{i > 0 && (
											<Button
												type="button"
												size="icon"
												variant="ghost"
												className="size-6"
												title="Copy previous week"
												aria-label={`Copy previous week to ${week.number}`}
												onClick={() =>
													put([i], metrics, (k) => draft[i - 1][k])
												}
											>
												<ChevronRight />
											</Button>
										)}
									</div>
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{metrics.map((metric, r) => {
							const { label, unit, color } = dimensions[metric];
							return (
								<tr key={metric}>
									<th
										scope="row"
										className="sticky left-0 z-10 bg-card px-2 text-left font-medium whitespace-nowrap"
									>
										<div className="flex items-center gap-2">
											<span
												className="size-2 rounded-sm"
												style={{ backgroundColor: color }}
											/>
											{label} ({unit})
											{rows.length > 1 && (
												<Button
													type="button"
													variant="ghost"
													size="icon"
													className="ml-auto size-7"
													aria-label={`Fill ${label} from first week`}
													title="Apply the first week's value to this row"
													disabled={draft[0][metric] === undefined}
													onClick={() =>
														put(
															rows.map((_, i) => i),
															[metric],
															() => draft[0][metric],
														)
													}
												>
													<ChevronsRight />
												</Button>
											)}
										</div>
									</th>
									{rows.map(({ week, locked }, i) => (
										<td key={week.key} className="p-1">
											<Input
												type="number"
												step="any"
												min="0"
												className="min-w-20 px-2 text-right tabular-nums read-only:opacity-60 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
												aria-label={`${label} ${week.number}`}
												placeholder="—"
												data-cell={`${r}-${i}`}
												readOnly={locked.has(metric)}
												title={
													locked.has(metric)
														? "Managed in Calendar"
														: week.range
												}
												value={draft[i][metric] ?? ""}
												onKeyDown={(e) => navigate(e, r, i)}
												onFocus={(e) => e.target.select()}
												onChange={(e) => {
													const value =
														e.target.value === ""
															? undefined
															: e.target.valueAsNumber;
													put([i], [metric], () => value);
												}}
											/>
										</td>
									))}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			{rows.some((row) => row.locked.size > 0) && (
				<p className="text-xs text-muted-foreground">
					Dimmed targets are managed in Calendar.
				</p>
			)}
		</>
	);
}
