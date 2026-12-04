import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// A chronologically-sorted list (oldest first), sized to its upcoming items
// plus part of the last past one. The past stays mounted above, scrolled out of
// view: scroll up to see it. The part-row showing is covered by a fade, so it
// reads as "there is more above". Sizes are measured from the rendered rows and
// follow them as they change (adding or deleting an item).
// How much of the last past row shows above the upcoming ones, in rows.
const PEEK_ROWS = 1;

export function TimelineList<T>({
	items,
	getKey,
	isPast,
	renderItem,
	loading,
	empty,
	noUpcoming = "Nothing upcoming.",
}: {
	items: T[];
	getKey: (item: T) => string;
	// Whether an item is in the past. Items are assumed sorted so all past
	// items come first.
	isPast: (item: T) => boolean;
	renderItem: (item: T) => ReactNode;
	loading?: boolean;
	empty?: ReactNode;
	// Shown in place of the upcoming items when all of them are past.
	noUpcoming?: ReactNode;
}) {
	const scrollRef = useRef<HTMLDivElement>(null);
	const pastRef = useRef<HTMLUListElement>(null);
	const upcomingRef = useRef<HTMLDivElement>(null);
	// height: of the viewport. peek: how much of the past shows above the first
	// upcoming item, which is also the fade's height.
	const [size, setSize] = useState<{ height: number; peek: number }>();
	// Something is scrolled out of view above: the fade shows.
	const [hiddenAbove, setHiddenAbove] = useState(false);

	const firstUpcoming = items.findIndex((item) => !isPast(item));
	// Everything is past → split sits at the end; otherwise at the first upcoming.
	const splitIndex = firstUpcoming === -1 ? items.length : firstUpcoming;
	const past = items.slice(0, splitIndex);
	const upcoming = items.slice(splitIndex);
	const hasItems = items.length > 0;

	useLayoutEffect(() => {
		const container = scrollRef.current;
		const upcomingEl = upcomingRef.current;
		if (!container || !upcomingEl) return;
		const lastPast = pastRef.current?.lastElementChild as HTMLElement | null;
		const fit = () => {
			// Part of the last past row, plus the gap above the upcoming block.
			const peek = lastPast
				? lastPast.offsetHeight * PEEK_ROWS +
					Number.parseFloat(getComputedStyle(upcomingEl).paddingTop)
				: 0;
			const height =
				upcomingEl.offsetHeight -
				Number.parseFloat(getComputedStyle(upcomingEl).paddingTop) +
				Number.parseFloat(getComputedStyle(container).paddingBottom) +
				peek;
			setSize({ height, peek });
		};
		fit();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(fit);
		observer.observe(upcomingEl);
		if (lastPast) observer.observe(lastPast);
		return () => observer.disconnect();
	}, [splitIndex, items.length]);

	// Rest on the first upcoming item, with the past scrolled above it.
	useLayoutEffect(() => {
		const container = scrollRef.current;
		const upcomingEl = upcomingRef.current;
		if (!container || !upcomingEl || !size) return;
		const gap = Number.parseFloat(getComputedStyle(upcomingEl).paddingTop);
		container.scrollTop = upcomingEl.offsetTop + gap - size.peek;
		setHiddenAbove(container.scrollTop > 0);
	}, [size]);

	if (!loading && !hasItems) {
		return <div className="p-2">{empty}</div>;
	}

	return (
		// The fade sits on this non-scrolling wrapper, so it stays at the top edge.
		<div className="relative">
			<div
				ref={scrollRef}
				className="relative overflow-y-auto p-2"
				style={{ height: size?.height }}
				onScroll={(event) => setHiddenAbove(event.currentTarget.scrollTop > 0)}
			>
				{past.length > 0 ? (
					<ul ref={pastRef} className="flex flex-col gap-1">
						{past.map((item) => (
							<li key={getKey(item)}>{renderItem(item)}</li>
						))}
					</ul>
				) : null}
				{/* pt-1 keeps the gap from the last past item. */}
				<div
					ref={upcomingRef}
					className={cn("flex flex-col", past.length > 0 && "pt-1")}
				>
					{upcoming.length > 0 ? (
						<ul className="flex flex-col gap-1">
							{upcoming.map((item) => (
								<li key={getKey(item)}>{renderItem(item)}</li>
							))}
						</ul>
					) : (
						<p className="text-muted-foreground py-3 text-center text-sm">
							{noUpcoming}
						</p>
					)}
				</div>
			</div>
			<div
				aria-hidden
				className={cn(
					"from-card via-card/80 pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b to-transparent transition-opacity duration-200",
					hiddenAbove ? "opacity-100" : "opacity-0",
				)}
				// From the viewport's top edge to where the first upcoming item begins.
				style={{ height: size?.peek ?? 0 }}
			/>
		</div>
	);
}
