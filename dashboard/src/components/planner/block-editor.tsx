import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogDescription,
	DialogHeader,
	DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type Block, colors, weeks } from "./preview";

export function BlockEditor({
	original,
	blocks,
	onChange,
	close,
}: {
	original: Block;
	blocks: Block[];
	onChange: (blocks: Block[]) => void;
	close: () => void;
}) {
	const [draft, set] = useState(original);
	const editing = blocks.includes(original);
	const others = blocks.filter((b) => b !== original);
	const overlap = others.find(
		(b) => b.start <= draft.end && draft.start <= b.end,
	);
	const error =
		draft.end < draft.start
			? "End week must not precede start week."
			: overlap
				? `Overlaps ${overlap.name}. Choose free weeks.`
				: null;
	const select =
		"bg-background border-input h-9 w-full rounded-md border px-2 font-normal";
	return (
		<Dialog
			open
			onOpenChange={(open) => {
				if (!open) close();
			}}
		>
			<DialogContent className="max-h-[90dvh] overflow-auto">
				<DialogHeader>
					<DialogTitle>{editing ? "Edit block" : "New block"}</DialogTitle>
					<DialogDescription>
						Sample season · Changes last until you leave this page.
					</DialogDescription>
				</DialogHeader>
				<form
					className="grid gap-4 text-sm font-medium"
					onSubmit={(e) => {
						e.preventDefault();
						if (!error && draft.name.trim())
							onChange(
								[...others, { ...draft, name: draft.name.trim() }].sort(
									(a, b) => a.start - b.start,
								),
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
						Type
						<select
							className={select}
							value={draft.type}
							onChange={(e) =>
								set({ ...draft, type: e.target.value as Block["type"] })
							}
						>
							{Object.keys(colors).map((type) => (
								<option key={type}>{type}</option>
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
					<DialogFooter>
						{editing && (
							<Button
								type="button"
								className="text-destructive sm:mr-auto"
								variant="ghost"
								onClick={() => onChange(others)}
							>
								Remove block
							</Button>
						)}
						<Button type="button" variant="outline" onClick={close}>
							Cancel
						</Button>
						<Button disabled={!!error || !draft.name.trim()}>Save block</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
