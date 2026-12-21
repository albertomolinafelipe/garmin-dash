import { Loader2, Trash2 } from "@/theme/icons";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

// How long the button stays armed before it gives up and resets.
const ARMED_MS = 3000;
// The second press is ignored for this long after arming, so a reflexive
// double-click does not delete outright.
const SETTLE_MS = 350;

// A delete button that takes two presses: the first arms it (it turns red and
// spells out "Delete"), the second deletes. It disarms by itself after a few
// seconds, on Escape, or when focus leaves it.
export function ConfirmDeleteButton({
	onConfirm,
	pending = false,
	label = "Delete",
	className,
}: {
	onConfirm: () => void;
	pending?: boolean;
	// Names the thing being deleted for assistive tech, e.g. "Delete segment".
	label?: string;
	className?: string;
}) {
	const [armedAt, setArmedAt] = useState<number | null>(null);
	const armed = armedAt != null || pending;
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => {
		if (armedAt == null) return;
		timer.current = setTimeout(() => setArmedAt(null), ARMED_MS);
		return () => clearTimeout(timer.current);
	}, [armedAt]);

	const onClick = () => {
		if (pending) return;
		if (armedAt == null) {
			setArmedAt(performance.now());
			return;
		}
		if (performance.now() - armedAt < SETTLE_MS) return;
		setArmedAt(null);
		onConfirm();
	};

	return (
		<button
			type="button"
			aria-label={armed ? `Confirm: ${label.toLowerCase()}` : label}
			title={armed ? "Press again to delete" : label}
			aria-busy={pending}
			disabled={pending}
			onClick={onClick}
			onBlur={() => setArmedAt(null)}
			onKeyDown={(event) => {
				if (event.key === "Escape" && armedAt != null) {
					event.stopPropagation();
					setArmedAt(null);
				}
			}}
			className={cn(
				"focus-visible:ring-ring/50 inline-flex h-7 shrink-0 items-center rounded-md border px-1.5 text-xs font-medium outline-none focus-visible:ring-[3px]",
				"transition-[background-color,border-color,color] duration-200 motion-reduce:transition-none",
				armed
					? "bg-destructive border-destructive text-destructive-foreground"
					: "text-muted-foreground hover:text-destructive hover:border-destructive/40 border-transparent bg-transparent",
				className,
			)}
		>
			{pending ? (
				<Loader2 className="size-4 animate-spin" />
			) : (
				<Trash2 className="size-4" />
			)}
			{/* The word slides out beside the icon when armed: the column animates
			    between 0fr and 1fr, so the button grows to the text's real width. */}
			<span
				aria-hidden
				className={cn(
					"grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none",
					armed ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
				)}
			>
				<span className="overflow-hidden whitespace-nowrap">
					<span className="pl-1">Delete</span>
				</span>
			</span>
		</button>
	);
}
