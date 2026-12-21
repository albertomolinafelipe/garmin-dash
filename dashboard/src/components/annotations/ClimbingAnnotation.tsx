import { Minus, Plus } from "@/theme/icons";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import {
	CLIMBING_FOCUS,
	CLIMBING_SUBTYPES,
	SCALE_OPTIONS,
} from "@/lib/activity-types";
import type { AnnotationInput } from "@/lib/annotations";
import { Button } from "@/components/ui/button";
import { NumberInput } from "@/components/ui/number-input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SegmentedField, cap } from "./fields";

export interface ClimbingActivity {
	id: unknown;
	subtype: string | null;
	focus: string | null;
	feeling: number | null;
	effort: number | null;
	hard_tries: number | null;
	notes: string | null;
}
interface Props {
	activity: ClimbingActivity;
	onSave: (patch: AnnotationInput) => unknown;
	foodOptions?: string[];
}

// Same label column as SegmentedField, so every row on the left lines up.
const ROW_LABEL =
	"text-muted-foreground w-20 shrink-0 text-[11px] font-semibold tracking-wide uppercase";

// Hard tries as − / count / +. The buttons save straight away, since each press
// is a deliberate change; typing in the box saves on blur, like the notes.
function HardTries({
	value,
	onSave,
}: {
	value: number | null;
	onSave: (patch: AnnotationInput) => unknown;
}) {
	const [draft, setDraft] = useState(value);
	const dirty = useRef(false);
	useEffect(() => {
		if (!dirty.current) setDraft(value);
	}, [value]);

	const step = (delta: number) => {
		const next = Math.max(0, (draft ?? 0) + delta);
		dirty.current = false;
		setDraft(next);
		void onSave({ hard_tries: next });
	};

	return (
		<div className="flex items-center gap-x-3">
			<span className={ROW_LABEL}>Hard tries</span>
			<div className="flex items-center gap-1">
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="size-8"
					aria-label="Fewer hard tries"
					disabled={!draft}
					onClick={() => step(-1)}
				>
					<Minus className="size-3.5" />
				</Button>
				<NumberInput
					aria-label="Hard tries"
					className="h-8 w-12 text-center tabular-nums"
					integer
					nonNegative
					placeholder="0"
					value={draft}
					onChange={(next) => {
						dirty.current = true;
						setDraft(next);
					}}
					onBlur={async () => {
						if (!dirty.current) return;
						const ok = await onSave({ hard_tries: draft });
						if (ok !== false) dirty.current = false;
					}}
				/>
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="size-8"
					aria-label="More hard tries"
					onClick={() => step(1)}
				>
					<Plus className="size-3.5" />
				</Button>
			</div>
		</div>
	);
}

// One column of inline rows, label on the left; notes is the last row and
// grows with its text instead of filling a fixed box.
export function ClimbingAnnotation({ activity, onSave }: Props) {
	const [notes, setNotes] = useState(activity.notes ?? "");
	const notesDirty = useRef(false);
	useEffect(() => {
		if (!notesDirty.current) setNotes(activity.notes ?? "");
	}, [activity.id, activity.notes]);
	// Auto-grow: fit the textarea to its content (field-sizing is not in every
	// browser yet). The min height in its class keeps a few lines when empty.
	const notesId = useId();
	const notesRef = useRef<HTMLTextAreaElement>(null);
	// biome-ignore lint/correctness/useExhaustiveDependencies: re-measure when the text changes
	useLayoutEffect(() => {
		const el = notesRef.current;
		if (!el) return;
		el.style.height = "auto";
		el.style.height = `${el.scrollHeight}px`;
	}, [notes]);

	const scale = (
		label: string,
		field: "feeling" | "effort",
		value: number | null,
	) => (
		<SegmentedField
			label={label}
			value={value?.toString() ?? ""}
			onChange={(next) => {
				if (next) void onSave({ [field]: Number(next) });
			}}
			options={SCALE_OPTIONS.map((option) => ({
				value: option.value,
				label: option.label,
				ariaLabel: `${label} ${option.label}`,
			}))}
		/>
	);

	return (
		<div className="space-y-3">
			<SegmentedField
				label="Type"
				value={activity.subtype ?? ""}
				onChange={(value) => {
					if (value) void onSave({ subtype: value });
				}}
				options={CLIMBING_SUBTYPES.map((value) => ({
					value,
					label: cap(value),
				}))}
				error={activity.subtype ? undefined : "Climbing type is required."}
			/>
			{scale("Feel", "feeling", activity.feeling)}
			{scale("Intensity", "effort", activity.effort)}
			<SegmentedField
				label="Focus"
				value={activity.focus ?? ""}
				onChange={(value) => {
					if (value) void onSave({ focus: value });
				}}
				options={CLIMBING_FOCUS.map((option) => ({
					value: option.value,
					label: option.label,
				}))}
				error={activity.focus ? undefined : "Focus is required."}
			/>
			<HardTries value={activity.hard_tries} onSave={onSave} />
			<div className="flex items-start gap-x-3">
				{/* pt lines the label up with the textarea's first line of text. */}
				<label htmlFor={notesId} className={cn(ROW_LABEL, "pt-2.5")}>
					Notes
				</label>
				<Textarea
					id={notesId}
					ref={notesRef}
					rows={3}
					className="border-input/50 min-h-20 resize-none overflow-hidden"
					placeholder="Sends, projects, how it felt…"
					value={notes}
					onChange={(event) => {
						notesDirty.current = true;
						setNotes(event.target.value);
					}}
					onBlur={async () => {
						if (!notesDirty.current) return;
						const ok = await onSave({ notes: notes || null });
						if (ok !== false) notesDirty.current = false;
					}}
				/>
			</div>
		</div>
	);
}
