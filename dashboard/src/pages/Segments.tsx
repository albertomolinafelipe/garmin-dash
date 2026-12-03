import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Clock3, Heart, Mountain, Route, Trophy } from "lucide-react";

import { RoutePreviewMap } from "@/components/calendar/route-preview-map";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	type Category,
	categoryColor,
	categoryIcon,
	typeLabel,
} from "@/lib/activity-types";
import { fmtDay, fmtDistance } from "@/lib/format";
import { SELECTION_COLOR } from "@/lib/map-tiles";
import {
	fmtEffortTime,
	type Segment,
	useSegmentEfforts,
	useSegments,
} from "@/lib/segments";
import { cn } from "@/lib/utils";

// Saved segments, each with its line on a small map. Picking one lists its
// efforts beside the list; the pick lives in the URL (?segment=), so it survives
// a reload and the back button from an activity.

function signedMetres(value: number): string {
	return `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(Math.round(value))} m`;
}

function SegmentRow({
	segment,
	selected,
	onSelect,
}: {
	segment: Segment;
	selected: boolean;
	onSelect: () => void;
}) {
	const track = useMemo(
		() =>
			(segment.geom?.coordinates ?? []).map(([lng, lat]) => ({ lat, lng })),
		[segment.geom],
	);
	const sport = segment.sport as Category;
	const Icon = categoryIcon[sport] ?? categoryIcon.other;
	const aggregate = segment.efforts_aggregate.aggregate;
	const count = aggregate?.count ?? 0;
	const best = aggregate?.min?.elapsed_s ?? null;
	const gain =
		segment.elevation_gain_m == null ? null : Number(segment.elevation_gain_m);
	const delta =
		segment.elevation_delta_m == null
			? null
			: Number(segment.elevation_delta_m);

	return (
		<button
			type="button"
			onClick={onSelect}
			aria-pressed={selected}
			className={cn(
				"bg-card hover:bg-accent/40 flex w-full items-stretch gap-4 overflow-hidden rounded-xl border p-2 text-left transition-colors",
				selected && "border-primary/60 bg-accent/40",
			)}
		>
			{track.length > 1 ? (
				<RoutePreviewMap
					track={track}
					color={SELECTION_COLOR}
					className="pointer-events-none h-24 w-36 shrink-0 rounded-lg"
				/>
			) : (
				<div className="bg-muted h-24 w-36 shrink-0 rounded-lg" />
			)}
			<div className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-1 pr-2">
				<div className="flex items-center gap-2">
					<Icon
						size={18}
						className="shrink-0"
						style={{ color: categoryColor[sport] }}
					/>
					<span className="truncate font-medium">{segment.name}</span>
				</div>
				<div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums">
					<span className="flex items-center gap-1" title="Length">
						<Route className="size-3.5" />
						{fmtDistance(Number(segment.length_m))}
					</span>
					{gain != null && (
						<span
							className="flex items-center gap-1"
							title="Elevation gain · net change"
						>
							<Mountain className="size-3.5" />
							{Math.round(gain)} m
							{delta != null && (
								<span className="text-xs">({signedMetres(delta)})</span>
							)}
						</span>
					)}
					<span title="Efforts">
						{count} {count === 1 ? "effort" : "efforts"}
					</span>
					{best != null && (
						<span className="flex items-center gap-1" title="Best time">
							<Trophy className="size-3.5" />
							{fmtEffortTime(best)}
						</span>
					)}
				</div>
			</div>
		</button>
	);
}

function EffortsPanel({ segment }: { segment: Segment }) {
	const { data, isPending, isError } = useSegmentEfforts(String(segment.id));
	const efforts = data?.segment_efforts ?? [];
	const best = efforts.reduce<number | null>(
		(min, e) => (min == null || e.elapsed_s < min ? e.elapsed_s : min),
		null,
	);

	return (
		<Card className="gap-3 py-4">
			<CardContent className="space-y-3 px-4">
				<div>
					<h2 className="text-lg font-semibold">{segment.name}</h2>
					<p className="text-muted-foreground text-sm">
						{efforts.length} {efforts.length === 1 ? "effort" : "efforts"},
						newest first
					</p>
				</div>
				{isPending ? (
					<p className="text-muted-foreground text-sm">Loading efforts…</p>
				) : isError ? (
					<p className="text-destructive text-sm">Could not load efforts.</p>
				) : efforts.length === 0 ? (
					<p className="text-muted-foreground text-sm">No efforts yet.</p>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Date</TableHead>
								<TableHead>Activity</TableHead>
								<TableHead className="text-right">
									<Clock3 className="inline size-3.5" /> Time
								</TableHead>
								<TableHead className="text-right">
									<Heart className="inline size-3.5" /> Avg / max
								</TableHead>
								<TableHead className="text-right">
									<Mountain className="inline size-3.5" /> Ascent
								</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{efforts.map((effort) => (
								<TableRow key={effort.id}>
									<TableCell className="tabular-nums">
										{fmtDay(effort.started_at)}
									</TableCell>
									<TableCell className="max-w-56">
										<Link
											to={`/activities/${effort.activity.id}`}
											className="block truncate hover:underline"
										>
											{effort.activity.name ??
												typeLabel(
													effort.activity.activity_type,
													effort.activity.subtype,
												)}
										</Link>
									</TableCell>
									<TableCell className="text-right font-medium tabular-nums">
										<span className="inline-flex items-center gap-2">
											{effort.elapsed_s === best && (
												<Badge
													className="px-1.5 py-0 text-[10px]"
													style={{
														backgroundColor: SELECTION_COLOR,
														color: "#1f1f28",
													}}
												>
													PR
												</Badge>
											)}
											{fmtEffortTime(effort.elapsed_s)}
										</span>
									</TableCell>
									<TableCell className="text-muted-foreground text-right tabular-nums">
										{effort.avg_hr == null
											? "—"
											: `${Math.round(effort.avg_hr)} / ${effort.max_hr ?? "—"}`}
									</TableCell>
									<TableCell className="text-muted-foreground text-right tabular-nums">
										{effort.ascent_m == null
											? "—"
											: `${Math.round(effort.ascent_m)} m`}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</CardContent>
		</Card>
	);
}

export function Segments() {
	const { data, isPending, isError } = useSegments();
	const [params, setParams] = useSearchParams();
	const segments = data?.segments ?? [];
	// Without a pick, show the newest segment rather than an empty panel.
	const selectedId = params.get("segment") ?? (segments[0]?.id?.toString() ?? null);
	const selected = segments.find((s) => String(s.id) === selectedId) ?? null;

	return (
		<div className="flex flex-col gap-4 p-4">
			<div>
				<h1 className="text-2xl font-semibold tracking-tight">Segments</h1>
				<p className="text-muted-foreground text-sm">
					Save one from a selection on an activity's profile.
				</p>
			</div>
			{isPending ? (
				<p className="text-muted-foreground text-sm">Loading segments…</p>
			) : isError ? (
				<p className="text-destructive text-sm">Could not load segments.</p>
			) : segments.length === 0 ? (
				<p className="text-muted-foreground text-sm">No segments yet.</p>
			) : (
				<div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
					<div className="flex flex-col gap-2">
						{segments.map((segment) => (
							<SegmentRow
								key={segment.id}
								segment={segment}
								selected={String(segment.id) === selectedId}
								onSelect={() =>
									setParams({ segment: String(segment.id) }, { replace: true })
								}
							/>
						))}
					</div>
					{selected && (
						<div className="lg:sticky lg:top-4">
							<EffortsPanel segment={selected} />
						</div>
					)}
				</div>
			)}
		</div>
	);
}
