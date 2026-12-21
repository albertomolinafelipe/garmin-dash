import { Bookmark, Check, Loader2, X } from "@/theme/icons";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
	MIN_SEGMENT_KM,
	saveSegmentError,
	useSaveSegment,
} from "@/lib/segments";

// The contents of the selection row, with a bookmark at the end that saves the
// range as a segment. Clicking it turns the row itself into a name field, so
// naming happens where the selection is rather than in a separate box. The
// database builds the line from the samples between the two elapsed times and
// matches it against every activity.
export function SaveSegmentRow({
	activityId,
	fromS,
	toS,
	distanceKm,
	onSaved,
	children,
}: {
	activityId: string;
	fromS: number;
	toS: number;
	distanceKm: number;
	onSaved?: () => void;
	// The range's stats, shown while not naming.
	children: ReactNode;
}) {
	const [naming, setNaming] = useState(false);
	const [name, setName] = useState("");
	const save = useSaveSegment();
	const tooShort = Math.abs(distanceKm) < MIN_SEGMENT_KM;
	const trimmed = name.trim();

	const cancel = () => {
		setNaming(false);
		setName("");
	};

	const submit = () => {
		if (!trimmed || save.isPending) return;
		save.mutate(
			{ activityId, fromS, toS, name: trimmed },
			{
				onSuccess: () => {
					toast.success("Segment saved");
					cancel();
					onSaved?.();
				},
				onError: (error) => toast.error(saveSegmentError(error)),
			},
		);
	};

	if (!naming) {
		return (
			<>
				{children}
				{/* A disabled button swallows hover, so the reason sits on a wrapper. */}
				<span
					title={
						tooShort ? "Segments must be at least 200 m" : "Save as segment"
					}
				>
					<Button
						variant="ghost"
						size="icon"
						className="text-muted-foreground hover:text-foreground size-5"
						aria-label="Save as segment"
						disabled={tooShort}
						onClick={() => setNaming(true)}
					>
						<Bookmark className="size-3.5" />
					</Button>
				</span>
			</>
		);
	}

	return (
		<form
			className="flex items-center gap-1.5"
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			<Bookmark className="text-muted-foreground size-3.5 shrink-0" />
			<input
				// biome-ignore lint/a11y/noAutofocus: opened by an explicit click
				autoFocus
				aria-label="Segment name"
				placeholder="Name this segment"
				value={name}
				disabled={save.isPending}
				onChange={(event) => setName(event.target.value)}
				onKeyDown={(event) => {
					if (event.key !== "Escape") return;
					// Back to the stats, keeping the selection: the page clears the
					// selection on Esc from a window listener.
					event.stopPropagation();
					cancel();
				}}
				className="placeholder:text-muted-foreground w-44 bg-transparent text-xs outline-none"
			/>
			<Button
				type="submit"
				variant="ghost"
				size="icon"
				className="text-muted-foreground hover:text-foreground size-5"
				aria-label="Save segment"
				title="Save (Enter)"
				disabled={!trimmed || save.isPending}
			>
				{save.isPending ? (
					<Loader2 className="size-3.5 animate-spin" />
				) : (
					<Check className="size-3.5" />
				)}
			</Button>
			<Button
				type="button"
				variant="ghost"
				size="icon"
				className="text-muted-foreground hover:text-foreground size-5"
				aria-label="Cancel"
				title="Cancel (Esc)"
				disabled={save.isPending}
				onClick={cancel}
			>
				<X className="size-3.5" />
			</Button>
		</form>
	);
}
