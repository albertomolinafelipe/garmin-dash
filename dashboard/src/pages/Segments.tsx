import {
	type ReactNode,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { ArrowDown } from "lucide-react";
import { RoutePreviewMap } from "@/components/calendar/route-preview-map";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { type MapMode, RouteMap } from "@/components/route-map";
import { SegmentElevation } from "@/components/segments/segment-elevation";
import { SegmentFitness } from "@/components/segments/segment-fitness";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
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
import { buildSamplePoints } from "@/lib/samples";
import { fmtGap, rankEfforts, summarizeEfforts } from "@/lib/segment-stats";
import {
	fmtEffortTime,
	type Segment,
	type SegmentEffort,
	useDeleteSegment,
	useEffortSamples,
	useSegmentEfforts,
	useSegments,
} from "@/lib/segments";
import { cn } from "@/lib/utils";

// Segments listed on the left; picking one (kept in the URL as ?segment=, so it
// survives a reload and the back button from an activity) shows the route map
// (the same one as the activity page) with the elevation profile under it, the
// headline numbers, the progression of every effort, and the efforts table.

const sportOf = (segment: Segment) => segment.sport as Category;

function SegmentListItem({
	segment,
	selected,
	onSelect,
}: {
	segment: Segment;
	selected: boolean;
	onSelect: () => void;
}) {
	const track = useMemo(
		() => (segment.geom?.coordinates ?? []).map(([lng, lat]) => ({ lat, lng })),
		[segment.geom],
	);
	const sport = sportOf(segment);
	const Icon = categoryIcon[sport] ?? categoryIcon.other;
	const aggregate = segment.efforts_aggregate.aggregate;
	const count = aggregate?.count ?? 0;
	const best = aggregate?.min?.elapsed_s ?? null;
	return (
		<button
			type="button"
			role="tab"
			aria-selected={selected}
			onClick={onSelect}
			className={cn(
				"focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-lg border p-1.5 text-left transition-colors outline-none focus-visible:ring-[3px]",
				selected
					? "bg-accent border-foreground/20"
					: "bg-card hover:bg-accent/50 border-transparent",
			)}
		>
			{track.length > 1 ? (
				<RoutePreviewMap
					track={track}
					color={SELECTION_COLOR}
					className="pointer-events-none h-14 w-20 shrink-0 rounded-md"
				/>
			) : (
				<div className="bg-muted h-14 w-20 shrink-0 rounded-md" />
			)}
			<div className="flex min-w-0 flex-1 flex-col gap-0.5 pr-1">
				<span className="flex items-center gap-1.5">
					<Icon size={14} className="shrink-0" style={{ color: categoryColor[sport] }} />
					<span className="truncate text-sm font-medium">{segment.name}</span>
				</span>
				<span className="text-muted-foreground truncate text-xs tabular-nums">
					{fmtDistance(Number(segment.length_m))} · {count}{" "}
					{count === 1 ? "effort" : "efforts"}
					{best != null && ` · PR ${fmtEffortTime(best)}`}
				</span>
			</div>
		</button>
	);
}

// The segment's route on the full map, with the activity page's styles and an
// expand button that opens it large in a dialog with the profile below it.
// Inline it fills its grid cell; the page places the profile beside it.
function SegmentMap({
	segment,
	marker,
	profile,
	mode,
	onModeChange,
}: {
	segment: Segment;
	// The point hovered on the elevation profile.
	marker: { lat: number; lng: number } | null;
	profile: ReactNode;
	mode: MapMode;
	onModeChange: (mode: MapMode) => void;
}) {
	const [expanded, setExpanded] = useState(false);
	const track = useMemo(
		() => (segment.geom?.coordinates ?? []).map(([lng, lat]) => ({ lat, lng })),
		[segment.geom],
	);
	if (track.length < 2) return null;
	const map = (isExpanded: boolean, className?: string) => (
		<RouteMap
			track={track}
			marker={marker}
			mode={mode}
			onModeChange={onModeChange}
			expanded={isExpanded}
			onExpandedChange={setExpanded}
			className={className}
		/>
	);
	return (
		<>
			<Dialog open={expanded} onOpenChange={setExpanded}>
				<DialogContent
					showCloseButton={false}
					className="flex h-[calc(100svh-4rem)] w-[calc(100vw-4rem)] max-w-none flex-col gap-4 border-0 bg-transparent p-0 shadow-none sm:max-w-none"
				>
					<DialogHeader className="sr-only">
						<DialogTitle>{segment.name}</DialogTitle>
					</DialogHeader>
					<div className="min-h-0 flex-1">{map(true)}</div>
					{profile}
				</DialogContent>
			</Dialog>
			{map(false, "h-full")}
		</>
	);
}

// The segment's name and headline numbers: length, climb, median time and
// effort count, on one row. Unlabelled: each value carries a small muted
// unit, with dividers between them.
function Overview({
	segment,
	efforts,
	action,
}: {
	segment: Segment;
	efforts: SegmentEffort[] | null;
	// Sits at the far end of the row, after the numbers.
	action?: ReactNode;
}) {
	const summary = useMemo(() => summarizeEfforts(efforts ?? []), [efforts]);
	const sport = sportOf(segment);
	const Icon = categoryIcon[sport] ?? categoryIcon.other;
	const length = Number(segment.length_m);
	const gain = segment.elevation_gain_m == null ? null : Number(segment.elevation_gain_m);
	const values: { key: string; value: string; unit?: string }[] = [
		{ key: "length", value: length ? (length / 1000).toFixed(2) : "—", unit: "km" },
		{ key: "gain", value: gain == null ? "—" : String(Math.round(gain)), unit: "m" },
		{
			key: "median",
			value: summary.median == null ? "—" : fmtEffortTime(summary.median),
		},
		{
			key: "efforts",
			value: efforts == null ? "—" : String(summary.count),
			unit: summary.count === 1 ? "effort" : "efforts",
		},
	];

	return (
		<Card className="shrink-0 py-3">
			<div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2 px-4">
			<div className="mr-auto flex min-w-0 items-center gap-2">
					<Icon size={22} className="shrink-0" style={{ color: categoryColor[sport] }} />
					<h2 className="truncate text-xl font-semibold">{segment.name}</h2>
				</div>
				<ul className="flex items-baseline divide-x">
					{values.map(({ key, value, unit }) => (
						<li
							key={key}
							className="flex items-baseline gap-1 whitespace-nowrap px-4 first:pl-0 last:pr-0"
						>
							<span className="text-lg font-semibold tabular-nums">{value}</span>
							{unit && <span className="text-muted-foreground text-base">{unit}</span>}
						</li>
					))}
				</ul>
				{action && <div className="ml-auto flex items-center">{action}</div>}
			</div>
		</Card>
	);
}

type Sort = "newest" | "fastest";

// A column header that sorts the table, with an arrow while it is active.
function SortHeader({
	label,
	active,
	onClick,
	className,
}: {
	label: string;
	active: boolean;
	onClick: () => void;
	className?: string;
}) {
	return (
		<TableHead className={className} aria-sort={active ? (label === "Time" ? "ascending" : "descending") : "none"}>
			<button
				type="button"
				onClick={onClick}
				className={cn(
					"hover:text-foreground inline-flex items-center gap-1 transition-colors",
					active && "text-foreground",
				)}
			>
				{label}
				<ArrowDown className={cn("size-3", active ? "opacity-100" : "opacity-0")} />
			</button>
		</TableHead>
	);
}

function EffortsTable({ efforts }: { efforts: SegmentEffort[] }) {
	const [sort, setSort] = useState<Sort>("newest");
	const rows = useMemo(() => {
		const ranked = rankEfforts(efforts);
		const sorted =
			sort === "fastest"
				? ranked.sort(
						(a, b) => a.elapsed_s - b.elapsed_s || a.started_at.localeCompare(b.started_at),
					)
				: ranked.sort((a, b) => b.started_at.localeCompare(a.started_at));
		// The PR (the first, on a tie) leads whatever the sort, pinned below the
		// header so it stays in view as the rest scroll under it.
		const prIdx = sorted.findIndex((e) => e.gap === 0);
		if (prIdx > 0) sorted.unshift(...sorted.splice(prIdx, 1));
		return sorted;
	}, [efforts, sort]);
	const pinned = rows[0]?.gap === 0 ? rows[0] : null;
	const rest = pinned ? rows.slice(1) : rows;

	// A fade over the bottom edge while there are rows below the fold.
	const scrollRef = useRef<HTMLDivElement>(null);
	const [moreBelow, setMoreBelow] = useState(false);
	const updateMoreBelow = () => {
		const el = scrollRef.current;
		if (el) setMoreBelow(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
	};
	useEffect(() => {
		const el = scrollRef.current;
		if (!el) return;
		updateMoreBelow();
		const observer = new ResizeObserver(updateMoreBelow);
		observer.observe(el);
		return () => observer.disconnect();
	}, [rows]);

	const effortRow = (effort: (typeof rows)[number], isPinned: boolean) => {
		const pr = effort.gap === 0;
		return (
			<TableRow
				key={effort.id}
				// Pinned, a line under it stands in for the row border, which (with
				// collapsed table borders) would stay behind as the header sticks.
				className={cn(
					isPinned && "border-b-0 [&>td]:shadow-[inset_0_-1px_0_var(--border)]",
				)}
				// A faint wash of the PR colour (hex + alpha).
				style={pr ? { backgroundColor: `${SELECTION_COLOR}14` } : undefined}
			>
				<TableCell className="text-muted-foreground pl-4 text-right tabular-nums">
					{effort.rank}
				</TableCell>
				<TableCell className="tabular-nums">{fmtDay(effort.started_at)}</TableCell>
				<TableCell className="max-w-56">
					<Link
						to={`/activities/${effort.activity.id}`}
						className="block truncate hover:underline"
					>
						{effort.activity.name ??
							typeLabel(effort.activity.activity_type, effort.activity.subtype)}
					</Link>
				</TableCell>
				<TableCell className="text-right font-medium tabular-nums">
					{fmtEffortTime(effort.elapsed_s)}
				</TableCell>
				<TableCell className="text-right tabular-nums">
					{pr ? (
						<Badge
							className="px-1.5 py-0 text-[10px]"
							style={{ backgroundColor: SELECTION_COLOR, color: "#1f1f28" }}
						>
							PR
						</Badge>
					) : (
						<span className="text-muted-foreground">{fmtGap(effort.gap)}</span>
					)}
				</TableCell>
				<TableCell className="text-muted-foreground text-right tabular-nums">
					{effort.avg_hr == null
						? "—"
						: `${Math.round(effort.avg_hr)} / ${effort.max_hr ?? "—"}`}
				</TableCell>
				<TableCell className="text-muted-foreground pr-4 text-right tabular-nums">
					{effort.ascent_m == null ? "—" : `${Math.round(effort.ascent_m)} m`}
				</TableCell>
			</TableRow>
		);
	};

	return (
		<Card className="py-2 lg:min-h-48 lg:flex-1">
			<CardContent className="flex min-h-0 flex-1 flex-col px-0">
				{/* Own scroll box so the header can stick; the shadcn Table wrapper
				    would become the (non-scrolling) sticky container. On lg the card
				    fills what the page leaves under the map, so the rows scroll here
				    rather than the window; stacked below lg it is capped instead. */}
				<div className="relative flex min-h-0 flex-1 flex-col">
				<div
					ref={scrollRef}
					onScroll={updateMoreBelow}
					className="max-h-[32rem] min-h-0 flex-1 overflow-auto lg:max-h-none"
				>
					<table className="w-full text-sm">
						<TableHeader className="bg-card sticky top-0 z-10">
							<TableRow>
								<TableHead className="w-12 pl-4 text-right">#</TableHead>
								<SortHeader
									label="Date"
									active={sort === "newest"}
									onClick={() => setSort("newest")}
								/>
								<TableHead>Activity</TableHead>
								<SortHeader
									label="Time"
									active={sort === "fastest"}
									onClick={() => setSort("fastest")}
									className="text-right"
								/>
								<TableHead className="text-right">Gap</TableHead>
								<TableHead className="text-right">HR</TableHead>
								<TableHead className="pr-4 text-right">Ascent</TableHead>
							</TableRow>
							{/* The PR rides in the sticky header itself, so the two stick as
							    one block with the header's opaque background behind it and
							    no gap between them for rows to show through. */}
							{pinned && effortRow(pinned, true)}
						</TableHeader>
						<TableBody>{rest.map((effort) => effortRow(effort, false))}</TableBody>
					</table>
				</div>
				<div
					aria-hidden
					className={cn(
						"from-card pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t to-transparent transition-opacity",
						moreBelow ? "opacity-100" : "opacity-0",
					)}
				/>
				</div>
			</CardContent>
		</Card>
	);
}

// The two cards beside the map: equal shares of the column's height (basis 0,
// so their content does not tip the split), with a floor for narrow screens
// where there is no square beside them to take the height from.
const PANEL = "min-h-56 flex-1 basis-0";

function SegmentDetail({
	segment,
	mapMode,
	onMapModeChange,
	deleteAction,
}: {
	segment: Segment;
	mapMode: MapMode;
	onMapModeChange: (mode: MapMode) => void;
	deleteAction?: ReactNode;
}) {
	const { data, isPending, isError } = useSegmentEfforts(String(segment.id));
	const efforts = data?.segment_efforts ?? null;
	const color = categoryColor[sportOf(segment)] ?? categoryColor.other;

	// The profile comes from one effort's samples: the activity the segment was
	// saved from, else the PR, so it follows the line the segment was drawn on.
	const profileEffort = useMemo(() => {
		if (!efforts?.length) return null;
		return (
			efforts.find(
				(e) =>
					segment.source_activity_id != null &&
					String(e.activity.id) === String(segment.source_activity_id),
			) ?? summarizeEfforts(efforts).best
		);
	}, [efforts, segment.source_activity_id]);
	const { data: samplesData } = useEffortSamples(profileEffort);
	const points = useMemo(
		() => buildSamplePoints(samplesData?.activity_samples ?? []).points,
		[samplesData],
	);
	const [hoverIdx, setHoverIdx] = useState<number | null>(null);
	const hovered = hoverIdx == null ? null : points[hoverIdx];
	const marker =
		hovered?.lat != null && hovered.lng != null
			? { lat: hovered.lat, lng: hovered.lng }
			: null;
	const hasProfile = points.filter((p) => p.elevation != null).length > 1;
	// Fixed height under the expanded map; inline it fills half the column
	// beside the map.
	const profile = (fill: boolean) =>
		hasProfile && (
			<Card className={cn("py-4", fill && PANEL)}>
				<CardContent className={cn("px-2", fill && "min-h-0 flex-1")}>
					<SegmentElevation
						points={points}
						onHover={setHoverIdx}
						className={fill ? "h-full" : undefined}
					/>
				</CardContent>
			</Card>
		);

	return (
		<div className="flex flex-col gap-4 lg:h-full lg:min-h-0">
			{/* A square map on the left half; on the right, the header, then the
			    profile and the efforts plot splitting the rest of the square's
			    height evenly. A grid item with an
			    aspect ratio is not stretched, so the square sets the row height and
			    the right column stretches to it. Narrow screens stack all three. */}
			<div className="grid shrink-0 gap-4 lg:grid-cols-2">
				<div className="aspect-square min-w-0">
					<SegmentMap
						segment={segment}
						marker={marker}
						profile={profile(false)}
						mode={mapMode}
						onModeChange={onMapModeChange}
					/>
				</div>
				<div className="flex min-w-0 flex-col gap-4">
					<Overview segment={segment} efforts={efforts} action={deleteAction} />
					{profile(true)}
					{isPending ? (
						<p className="text-muted-foreground text-sm">Loading efforts…</p>
					) : isError ? (
						<p className="text-destructive text-sm">Could not load efforts.</p>
					) : !efforts || efforts.length === 0 ? (
						<p className="text-muted-foreground text-sm">No efforts yet.</p>
					) : (
						<Card className={cn("py-4", PANEL)}>
							<CardContent className="min-h-0 flex-1 px-3">
								<SegmentFitness efforts={efforts} segment={segment} color={color} />
							</CardContent>
						</Card>
					)}
				</div>
			</div>
			{efforts && efforts.length > 0 && <EffortsTable efforts={efforts} />}
		</div>
	);
}

export function Segments() {
	const { data, isPending, isError } = useSegments();
	const [params, setParams] = useSearchParams();
	// Kept here so the chosen map style survives switching segments.
	const [mapMode, setMapMode] = useState<MapMode>("terrain");
	const segments = data?.segments ?? [];
	// Without a pick, show the newest segment rather than an empty page.
	const selectedId = params.get("segment") ?? segments[0]?.id?.toString() ?? null;
	const selected = segments.find((s) => String(s.id) === selectedId) ?? null;
	const deleteSegment = useDeleteSegment();

	const onDelete = (segment: Segment) => {
		const id = String(segment.id);
		// Land on the segment below it in the list (or above, if it was last),
		// rather than jumping back to the top.
		const index = segments.findIndex((s) => String(s.id) === id);
		const next = segments[index + 1] ?? segments[index - 1] ?? null;
		deleteSegment.mutate(id, {
			onSuccess: () => {
				toast.success(`Deleted “${segment.name}”`);
				setParams(next ? { segment: String(next.id) } : {}, { replace: true });
			},
			onError: () => toast.error("Could not delete the segment"),
		});
	};

	return (
		// On lg the page is exactly the window's height, so it never scrolls: the
		// efforts table takes what is left and scrolls inside itself.
		<div className="flex flex-col gap-4 p-4 lg:h-svh">
			{isPending ? (
				<p className="text-muted-foreground text-sm">Loading segments…</p>
			) : isError ? (
				<p className="text-destructive text-sm">Could not load segments.</p>
			) : segments.length === 0 ? (
				<p className="text-muted-foreground text-sm">
					No segments yet. Save one from a selection on an activity's profile.
				</p>
			) : (
				// List on the left, the selected segment's detail on the right. On lg
				// both fill the window's remaining height; a long list scrolls itself.
				<div className="grid items-start gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-[18rem_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:items-stretch">
					<div
						role="tablist"
						aria-label="Segments"
						aria-orientation="vertical"
						className="flex flex-col gap-1 lg:min-h-0 lg:overflow-y-auto"
					>
						{segments.map((segment) => (
							<SegmentListItem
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
						<SegmentDetail
							key={String(selected.id)}
							segment={selected}
							mapMode={mapMode}
							onMapModeChange={setMapMode}
							deleteAction={
								<ConfirmDeleteButton
									label="Delete segment"
									pending={deleteSegment.isPending}
									onConfirm={() => onDelete(selected)}
								/>
							}
						/>
					)}
				</div>
			)}
		</div>
	);
}
