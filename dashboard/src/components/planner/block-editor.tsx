import { objectiveVariables } from "./objectives";
import { ObjectiveGrid, useObjectiveDraft } from "./objective-editor";
import type { LoadRow } from "./use-weekly-load";
import { WeekMix } from "./week-mix";
import { usePreview } from "./preview";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogHeader,
	DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	type Block,
	type PlannerModel,
	type WeekType,
	weekTypes,
	blockVariables,
} from "./model";
import { useSaveBlockMutation, useRemoveBlockMutation } from "@/graphql/hooks";

export function BlockEditor({
	original,
	loads,
	model,
	onSaved,
	close,
}: {
	original: Block;
	loads: LoadRow[];
	model: PlannerModel;
	onSaved: (block: Block) => void;
	close: () => void;
}) {
	const preview = usePreview();
	const [draft, set] = useState(original);
	const { weeks, blocks, periods } = model;
	const save = useSaveBlockMutation(),
		remove = useRemoveBlockMutation();
	const pending = save.isPending || remove.isPending;
	const [edits, setEdits] = useState<Record<string, WeekType | "">>({});
	const blockWeeks = weeks.slice(draft.start, draft.end + 1);
	const editing = !!original.id;
	const others = blocks.filter((b) => b.id !== original.id);
	const overlap = others.find(
		(b) => b.start <= draft.end && draft.start <= b.end,
	);
	const error =
		draft.end < draft.start
			? "End week must not precede start week."
			: overlap
				? `Overlaps ${overlap.name}. Choose free weeks.`
				: null;
	const objectives = useObjectiveDraft(
		!editing || error
			? []
			: loads
					.slice(draft.start, draft.end + 1)
					.map((row) => ({
						...row,
						week: {
							...row.week,
							type: (edits[row.week.key] ?? row.week.type) || undefined,
						},
					})),
	);
	const select =
		"bg-background border-input h-9 w-full rounded-md border px-2 font-normal";
	return (
		<Dialog
			open
			onOpenChange={(open) => {
				if (!open && !pending) close();
			}}
		>
			<DialogContent
				aria-describedby={undefined}
				className={
					editing
						? "max-h-[90dvh] overflow-auto sm:max-w-[min(95vw,48rem)]"
						: "max-h-[90dvh] overflow-auto"
				}
			>
				<DialogHeader>
					<DialogTitle>{editing ? "Edit block" : "New block"}</DialogTitle>
				</DialogHeader>
				<form
					className="grid min-w-0 gap-4 text-sm font-medium"
					onSubmit={(e) => {
						e.preventDefault();
						if (error || objectives.invalid || !draft.name.trim() || pending)
							return;
						const vars = blockVariables(draft, weeks, edits);
						if (preview) {
							preview.saveBlock(vars);
							if (objectives.changes.length)
								preview.saveObjectives(objectives.changes);
							onSaved(draft);
							return;
						}
						const { clear: clearTargets, targets } = objectiveVariables(
							objectives.changes,
						);
						save.mutate(
							{ ...vars, clearTargets, targets },
							{ onSuccess: () => onSaved(draft) },
						);
					}}
				>
					<label className="grid gap-1.5">
						Block name
						<Input
							required
							value={draft.name}
							onChange={(e) => set({ ...draft, name: e.target.value })}
						/>
					</label>
					<label className="grid gap-1.5">
						Training period
						<select
							className={select}
							value={draft.period.id}
							onChange={(e) =>
								set({
									...draft,
									period: periods.find((p) => p.id === e.target.value)!,
								})
							}
						>
							{periods.map((p) => (
								<option key={p.id} value={p.id}>
									{p.name}
								</option>
							))}
						</select>
					</label>
					<div className="grid grid-cols-2 gap-3">
						{(["start", "end"] as const).map((field) => (
							<label key={field} className="grid gap-1.5">
								{field === "start" ? "Start week" : "End week"}
								<select
									className={select}
									value={draft[field]}
									onChange={(e) =>
										set({ ...draft, [field]: Number(e.target.value) })
									}
								>
									{weeks
										.filter((w) => w.season === weeks[original.start].season)
										.map((w) => (
											<option key={w.index} value={w.index}>
												{w.number} · {w[field]}
											</option>
										))}
								</select>
							</label>
						))}
					</div>
					{error && (
						<p role="alert" className="text-destructive">
							{error}
						</p>
					)}
					<label className="grid gap-1.5">
						Intention
						<Textarea
							value={draft.intention}
							onChange={(e) => set({ ...draft, intention: e.target.value })}
						/>
					</label>
					{!error && (
						<fieldset className="grid gap-2">
							<legend className="mb-2">Week types</legend>
							<WeekMix weeks={blockWeeks} edits={edits} />
							{blockWeeks.map((w) => (
								<label
									key={w.key}
									className="grid grid-cols-2 items-center gap-2"
								>
									<span>
										{w.number} · {w.range}
									</span>
									<select
										aria-label={"Week type " + w.key}
										className={select}
										value={edits[w.key] ?? w.type ?? ""}
										onChange={(e) =>
											setEdits({
												...edits,
												[w.key]: e.target.value as WeekType | "",
											})
										}
									>
										<option value="">Unassigned</option>
										{Object.entries(weekTypes).map(([code, name]) => (
											<option key={code} value={code}>
												{code} · {name}
											</option>
										))}
									</select>
								</label>
							))}
						</fieldset>
					)}
					{editing && !error && (
						<section className="grid min-w-0 gap-2">
							<h3>Objectives</h3>
							{loads.length ? (
								<ObjectiveGrid {...objectives} />
							) : (
								<p className="text-muted-foreground">Objectives unavailable.</p>
							)}
							{objectives.invalid && (
								<p role="alert" className="text-destructive">
									Enter positive targets or clear the cell.
								</p>
							)}
						</section>
					)}
					{(save.isError || remove.isError) && (
						<p role="alert" className="text-destructive">
							Could not save changes. Check for overlapping blocks or changes in
							Calendar and try again.
						</p>
					)}
					<DialogFooter>
						{editing && (
							<Button
								type="button"
								className="text-destructive sm:mr-auto"
								variant="ghost"
								disabled={pending}
								onClick={() => {
									if (preview) {
										preview.removeBlock(original.id!);
										close();
										return;
									}
									remove.mutate({ id: original.id }, { onSuccess: close });
								}}
							>
								Remove block
							</Button>
						)}
						<Button
							type="button"
							variant="outline"
							disabled={pending}
							onClick={close}
						>
							Cancel
						</Button>
						<Button
							disabled={
								pending || !!error || objectives.invalid || !draft.name.trim()
							}
						>
							Save block
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
