import { useEffect, useRef, useState } from "react";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ImagePlus } from "@/theme/icons";
import type { Week } from "./model";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
	addPhoto,
	removePhoto,
	loadPhoto,
	listPhotos,
	photoOwner,
	photoTypes,
	slots,
} from "@/graphql/week-photos";

function Photo({ id }: { id: string }) {
	const { data, error } = useQuery({
		queryKey: ["week-photo", photoOwner(), id],
		queryFn: () => loadPhoto(id),
		staleTime: Infinity,
		gcTime: 60000,
	});
	const [url, setUrl] = useState<string>();
	useEffect(() => {
		if (!data) return;
		const src = URL.createObjectURL(data);
		setUrl(src);
		return () => URL.revokeObjectURL(src);
	}, [data]);
	if (error) return <span className="p-2 text-sm">Photo unavailable</span>;
	return url ? (
		<img src={url} alt="" className="absolute inset-0 size-full object-cover" />
	) : null;
}

export function WeekBanner({
	week,
	weeks,
	jump,
}: {
	week: Week;
	weeks: Week[];
	jump: (index: number) => void;
}) {
	const { season } = week;
	const input = useRef<HTMLInputElement>(null);
	const client = useQueryClient();
	const owner = photoOwner();
	const queryKey = ["week-photos", owner, season.id];
	const {
		data: photos = [],
		isPending,
		error,
	} = useQuery({
		queryKey,
		queryFn: () => listPhotos(season.id),
		enabled: !!owner,
		retry: false,
	});
	const current = photos.filter((p) => p.week === week.key);
	const free = slots.filter((slot) => !current.some((p) => p.slot === slot));
	const change = useMutation({
		mutationKey: queryKey,
		mutationFn: async (action: { remove: string } | { files: File[] }) => {
			if ("remove" in action) return removePhoto(action.remove);
			for (const [i, file] of action.files.entries())
				await addPhoto(season.id, week.key, free[i], file);
		},
		onError: () =>
			toast.error(
				"Could not save all photo changes. Check the banner and try again.",
			),
		onSettled: () => client.invalidateQueries({ queryKey }),
	});
	const gallery = weeks
		.slice(season.start, season.end + 1)
		.filter((w) => photos.some((p) => p.week === w.key));
	// Browse by the week that owns the banner, but always add to the selected week.
	const position = gallery.filter((w) => w.index <= week.index).length - 1;
	const source = gallery[position];
	const canBrowse = gallery.length > (source ? 1 : 0);
	const shown = photos.filter((p) => p.week === source?.key);
	function move(step: number) {
		const next =
			position < 0 && step < 0
				? gallery.length - 1
				: (position + step + gallery.length) % gallery.length;
		jump(gallery[next].index);
	}
	if (!owner) return null;
	if (error)
		return (
			<p className="text-sm text-muted-foreground">
				Season photos unavailable.
			</p>
		);
	if (isPending) return null;
	return (
		<section
			aria-busy={change.isPending}
			aria-label="Season photos"
			className="relative flex aspect-[3/1] min-h-32 gap-1 overflow-hidden rounded-lg bg-muted/40"
		>
			<input
				hidden
				multiple
				ref={input}
				type="file"
				accept={photoTypes.join(",")}
				disabled={change.isPending}
				aria-label="Choose weekly photos"
				onChange={(event) => {
					const files = Array.from(event.target.files ?? []).slice(
						0,
						free.length,
					);
					event.target.value = "";
					if (!files.length) return;
					if (
						files.some((f) => !photoTypes.includes(f.type) || f.size > 10485760)
					)
						return toast.error(
							"Choose JPEG, PNG, WebP or AVIF images up to 10 MiB each.",
						);
					change.mutate({ files });
				}}
			/>
			{shown.map(({ file_id }, i) => (
				<div key={file_id} className="group/photo relative min-w-0 flex-1">
					<Photo id={file_id} />
					{current.length > 0 && (
						<div className="absolute top-2 left-2 rounded-md bg-background/70 md:opacity-0 md:group-hover/photo:opacity-100 md:focus-within:opacity-100">
							<ConfirmDeleteButton
								label={`Remove photo ${i + 1}`}
								pending={
									change.isPending &&
									"remove" in change.variables &&
									change.variables.remove === file_id
								}
								onConfirm={() => {
									if (!change.isPending) change.mutate({ remove: file_id });
								}}
							/>
						</div>
					)}
				</div>
			))}
			{free.length > 0 && (
				<Button
					size="icon"
					variant="ghost"
					disabled={change.isPending}
					aria-label="Add photos to selected week"
					title="Add photos to selected week (up to 3)"
					onClick={() => input.current?.click()}
					className="absolute top-2 right-2 size-7 bg-background/70"
				>
					<ImagePlus />
				</Button>
			)}
			<div className="absolute right-2 bottom-2 flex items-center rounded-md bg-background/70 text-xs tabular-nums">
				<Button
					size="icon"
					variant="ghost"
					disabled={!canBrowse}
					aria-label="Previous season photo"
					className="size-7"
					onClick={() => move(-1)}
				>
					<ChevronLeft />
				</Button>
				<span aria-live="polite">
					{(source ?? week).index - season.start + 1} /{" "}
					{season.end - season.start + 1}
				</span>
				<Button
					size="icon"
					variant="ghost"
					disabled={!canBrowse}
					aria-label="Next season photo"
					className="size-7"
					onClick={() => move(1)}
				>
					<ChevronRight />
				</Button>
			</div>
		</section>
	);
}
