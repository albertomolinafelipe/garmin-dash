import { SegmentsIcon } from "@/theme/icons";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { fmtEffortTime, useActivitySegments } from "@/lib/segments";

export function MapSegments({ activityId, onPreview }: {
	activityId: string;
	onPreview: (track: { lat: number; lng: number }[] | null) => void;
}) {
	const { data } = useActivitySegments(activityId);
	const [open, setOpen] = useState<"hover" | "pinned" | null>(null);
	const root = useRef<HTMLDivElement>(null);
	const button = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		function outside(event: PointerEvent) {
			if (!root.current?.contains(event.target as Node)) setOpen(null);
		}
		document.addEventListener("pointerdown", outside);
		return () => document.removeEventListener("pointerdown", outside);
	}, [open]);

	useEffect(() => () => onPreview(null), [open, data, onPreview]);

	if (!data?.length) return null;
	return (
		<div
			ref={root}
			className="relative flex"
			onPointerEnter={(event) => {
				if (event.pointerType === "mouse" && !open) setOpen("hover");
			}}
			onPointerLeave={() => { if (open === "hover") setOpen(null); }}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
			}}
			onKeyDown={(event) => {
				if (event.key !== "Escape" || !open) return;
				event.stopPropagation();
				setOpen(null);
				button.current?.focus();
			}}
		>
			<Button
				ref={button}
				variant="ghost"
				size="icon"
				className="bg-background/90 text-muted-foreground hover:text-foreground size-7 border shadow-sm backdrop-blur"
				aria-label="Activity segments"
				aria-expanded={!!open}
				onClick={() => setOpen(open === "pinned" ? null : "pinned")}
			>
				<SegmentsIcon className="size-4" />
			</Button>
			{open && (
				<div className="absolute top-full right-0 z-10 w-64 pt-1 @min-[34rem]:top-0 @min-[34rem]:right-auto @min-[34rem]:left-full @min-[34rem]:pt-0 @min-[34rem]:pl-1">
					<div className="bg-background/95 max-h-48 overflow-y-auto overscroll-contain rounded-lg border p-1 text-xs shadow-md backdrop-blur">
						{data.map((effort) => (
							<Link
								key={effort.id}
								to={`/segments?segment=${effort.segmentId}`}
								className="hover:bg-accent focus-visible:bg-accent flex items-center gap-3 rounded-md px-2 py-2 tabular-nums"
								onMouseEnter={() => onPreview(effort.track ?? null)}
								onMouseLeave={() => onPreview(null)}
								onFocus={() => onPreview(effort.track ?? null)}
								onBlur={() => onPreview(null)}
							>
								<span className="flex-1 truncate font-medium" title={effort.name}>{effort.name}</span>
								<span>{fmtEffortTime(effort.elapsed_s)}</span>
								<span className="text-muted-foreground w-14 text-right">{effort.rank} / {effort.total}</span>
							</Link>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
