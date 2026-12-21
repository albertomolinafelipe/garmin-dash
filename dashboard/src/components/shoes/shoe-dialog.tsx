import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ShoesIcon } from "@/theme/icons";
import { toast } from "sonner";

import { SegmentedField, cap } from "@/components/annotations/fields";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { categoryIcon } from "@/lib/activity-types";
import {
	SHOE_SPORTS,
	type Shoe,
	type ShoeSport,
	useInsertShoe,
	useUpdateShoe,
	wearsByDistance,
} from "@/lib/shoes";
import { cn } from "@/lib/utils";

function ShoeThumb({ src, className }: { src: string; className?: string }) {
	return (
		<div
			className={cn(
				"flex shrink-0 items-center justify-center overflow-hidden rounded-md border bg-shoe-image",
				className,
			)}
		>
			{src ? (
				// biome-ignore lint/a11y/useAltText: decorative shoe thumbnail
				<img src={src} alt="" className="size-full object-contain" />
			) : (
				<ShoesIcon className="size-1/2 text-shoe-placeholder" />
			)}
		</div>
	);
}

// One dialog for both adding (shoe undefined) and editing an existing shoe.
export function ShoeDialog({
	shoe,
	defaultSport,
	open,
	onOpenChange,
}: {
	shoe?: Shoe;
	defaultSport: ShoeSport;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const queryClient = useQueryClient();
	const insert = useInsertShoe();
	const update = useUpdateShoe();
	const pending = insert.isPending || update.isPending;
	const [name, setName] = useState("");
	const [sport, setSport] = useState<ShoeSport>(defaultSport);
	const [imageUrl, setImageUrl] = useState("");
	const [startingKm, setStartingKm] = useState<number | null>(null);

	// Reload the form each time the dialog opens, so a cancelled edit is dropped.
	useEffect(() => {
		if (!open) return;
		setName(shoe?.name ?? "");
		setSport(shoe?.sport ?? defaultSport);
		setImageUrl(shoe?.image_url ?? "");
		const km = Number(shoe?.starting_km ?? 0);
		setStartingKm(km > 0 ? km : null);
	}, [open, shoe, defaultSport]);

	const valid = name.trim() !== "";

	const submit = async () => {
		if (!valid || pending) return;
		const object = {
			name: name.trim(),
			sport,
			image_url: imageUrl.trim() || null,
			starting_km: wearsByDistance(sport) ? (startingKm ?? 0) : 0,
		};
		try {
			if (shoe) await update.mutateAsync({ id: shoe.id, set: object });
			else await insert.mutateAsync(object);
			await queryClient.invalidateQueries({ queryKey: ["shoes"] });
			onOpenChange(false);
		} catch {
			toast.error(shoe ? "Could not save the shoe" : "Could not add the shoe");
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>{shoe ? "Edit shoe" : "New shoe"}</DialogTitle>
					<DialogDescription>
						{wearsByDistance(sport)
							? "Starting km seeds distance covered before importing."
							: "Climbing shoes are tracked by hours used."}
					</DialogDescription>
				</DialogHeader>
				<form
					className="space-y-5"
					onSubmit={(event) => {
						event.preventDefault();
						void submit();
					}}
				>
					<SegmentedField
						label="Sport"
						value={sport}
						onChange={(next) => {
							if (next) setSport(next as ShoeSport);
						}}
						options={SHOE_SPORTS.map((value) => ({
							value,
							label: cap(value),
							icon: categoryIcon[value],
						}))}
					/>
					<div className="grid gap-2">
						<Label htmlFor="shoe-name">Name</Label>
						<Input
							id="shoe-name"
							value={name}
							placeholder="e.g. Saucony Peregrine 14"
							disabled={pending}
							autoFocus
							onChange={(event) => setName(event.target.value)}
						/>
					</div>
					<div className="grid gap-2">
						<Label htmlFor="shoe-image">Image URL</Label>
						<div className="flex items-center gap-3">
							<Input
								id="shoe-image"
								value={imageUrl}
								placeholder="https://…"
								disabled={pending}
								onChange={(event) => setImageUrl(event.target.value)}
							/>
							<ShoeThumb src={imageUrl.trim()} className="size-12" />
						</div>
					</div>
					{wearsByDistance(sport) && (
						<div className="grid gap-2">
							<Label htmlFor="shoe-starting-km">Starting km</Label>
							<NumberInput
								id="shoe-starting-km"
								nonNegative
								value={startingKm}
								placeholder="0"
								disabled={pending}
								onChange={setStartingKm}
							/>
						</div>
					)}
					<DialogFooter>
						<Button type="submit" disabled={!valid || pending}>
							{pending ? "Saving…" : shoe ? "Save" : "Add shoe"}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
