import { WeekPicker } from "./week-picker";
import { Plus } from "@/theme/icons";
import { usePreview } from "./preview";
import { useState } from "react";
import { addWeeks, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { useCreateSeasonMutation } from "@/graphql/hooks";
import { monday, type Week } from "./model";

export function SeasonEditor({
	weeks,
	requestedStart,
	onClose,
	onCreated,
}: {
	weeks: Week[];
	requestedStart?: string | null;
	onClose?: () => void;
	onCreated: (date: string) => void;
}) {
	const [open, setOpen] = useState(!!requestedStart);
	function close() {
		setOpen(false);
		onClose?.();
	}
	const preview = usePreview();
	const create = useCreateSeasonMutation();
	const compact = weeks.length > 0;
	const first = weeks.at(-1)?.key;
	const [from, setStart] = useState(requestedStart ?? "");
	const [to, setEnd] = useState(() => {
		if (!requestedStart) return "";
		const limit = weeks.find((w) => w.key > requestedStart);
		const end = monday(addWeeks(parseISO(requestedStart), 11));
		return limit && limit.key <= end
			? monday(addWeeks(parseISO(limit.key), -1))
			: end;
	});
	const overlap = weeks.find((w) => from <= w.key && w.key <= to);
	const error =
		to && to < from
			? "End week must not precede start week."
			: overlap
				? `Overlaps ${overlap.season.name}.`
				: null;
	return (
		<>
			<Button
				size={compact ? "icon" : "sm"}
				variant={compact ? "ghost" : "outline"}
				className={compact ? "size-6" : undefined}
				aria-label="New season"
				title="New season"
				onClick={() => {
					const date =
						first && first >= monday(new Date())
							? addWeeks(parseISO(first), 1)
							: new Date();
					setStart(monday(date));
					setEnd(monday(addWeeks(date, 11)));
					create.reset();
					setOpen(true);
				}}
			>
				{compact ? <Plus className="size-4" /> : "New season"}
			</Button>
			<Dialog
				open={open}
				onOpenChange={(value) => {
					if (!create.isPending && !value) close();
				}}
			>
				<DialogContent aria-describedby={undefined}>
					<DialogHeader>
						<DialogTitle>New season</DialogTitle>
					</DialogHeader>
					<form
						className="grid gap-4 text-sm"
						onSubmit={(e) => {
							e.preventDefault();
							const name = String(
								new FormData(e.currentTarget).get("name"),
							).trim();
							if (!name || !from || !to || error) return;
							const season = { name, start_week: from, end_week: to };
							const onSuccess = () => {
								close();
								onCreated(from);
							};
							if (preview) {
								preview.createSeason(season);
								onSuccess();
								return;
							}
							create.mutate({ season }, { onSuccess });
						}}
					>
						<label>
							Season name
							<Input required pattern=".*\S.*" name="name" />
						</label>
						<div className="grid gap-3 sm:grid-cols-2">
							<WeekPicker label="First week" value={from} onChange={setStart} />
							<WeekPicker label="Last week" value={to} onChange={setEnd} />
						</div>
						{(error || create.isError) && (
							<p role="alert" className="text-destructive">
								{error ?? "Could not create season. Try again."}
							</p>
						)}
						<DialogFooter>
							<Button
								type="button"
								variant="outline"
								disabled={create.isPending}
								onClick={close}
							>
								Cancel
							</Button>
							<Button disabled={!!error || create.isPending}>
								Create season
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</>
	);
}
