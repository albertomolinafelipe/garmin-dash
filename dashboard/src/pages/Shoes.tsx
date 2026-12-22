import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { glyphs, Archive, ArchiveRestore, ChevronDown, ShoesIcon, Pencil, Plus } from "@/theme/icons";
import { toast } from "sonner";

import { SummaryStat } from "@/components/activity-summary";
import { cap } from "@/components/annotations/fields";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { ShoeDialog } from "@/components/shoes/shoe-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoeHistory } from "@/components/shoes/shoe-history";
import { useActivities } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { categoryColor, categoryIcon } from "@/lib/activity-types";
import {
	lifetimeElevationM,
	lifetimeHours,
	lifetimeKm,
	SHOE_SPORTS,
	type Shoe,
	type ShoeSport,
	useDeleteShoe,
	useShoes,
	useUpdateShoe,
	wearsByDistance,
} from "@/lib/shoes";

const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });

// Most-used first: km for distance sports, hours for climbing.
function wear(shoe: Shoe): number {
	return wearsByDistance(shoe.sport) ? lifetimeKm(shoe) : lifetimeHours(shoe);
}

function ShoeActions({ shoe, onEdit }: { shoe: Shoe; onEdit: () => void }) {
	const queryClient = useQueryClient();
	const remove = useDeleteShoe();
	const update = useUpdateShoe();
	const deleteShoe = async () => {
		try {
			await remove.mutateAsync(shoe.id);
			await queryClient.invalidateQueries({ queryKey: ["shoes"] });
		} catch {
			toast.error("Could not delete the shoe");
		}
	};

	const toggleArchived = async () => {
		try {
			await update.mutateAsync({
				id: shoe.id,
				set: { archived: !shoe.archived },
			});
			await queryClient.invalidateQueries({ queryKey: ["shoes"] });
		} catch {
			toast.error(shoe.archived ? "Could not restore the shoe" : "Could not archive the shoe");
		}
	};

	const ArchiveIcon = shoe.archived ? ArchiveRestore : Archive;
	const action = shoe.archived ? "Restore" : "Archive";
	return (
		<div className="flex shrink-0 items-center justify-self-end gap-1">
			<Button
				variant="ghost"
				size="icon"
				className="size-7"
				title="Edit shoe"
				aria-label="Edit shoe"
				onClick={onEdit}
			>
				<Pencil />
			</Button>
			<Button
				variant="ghost"
				size="icon"
				className="size-7"
				aria-label={`${action} ${shoe.name}`}
				title={action}
				disabled={update.isPending || remove.isPending}
				onClick={toggleArchived}
			>
				<ArchiveIcon />
			</Button>
			<ConfirmDeleteButton
				label={`Delete ${shoe.name}`}
				pending={remove.isPending}
				onConfirm={deleteShoe}
			/>
		</div>
	);
}

function ShoeList({
	pairs,
	selected,
	onSelect,
}: {
	pairs: Shoe[];
	selected?: Shoe;
	onSelect: (shoe: Shoe) => void;
}) {
	return pairs.map((shoe) => (
		<button
			key={shoe.id}
			type="button"
			aria-pressed={shoe === selected}
			onClick={() => onSelect(shoe)}
			className={cn(
				"hover:bg-accent/60 flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors",
				shoe === selected ? "bg-accent border-foreground/25" : "bg-card border-transparent",
			)}
		>
			<span className="bg-muted flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg">
				{shoe.image_url ? (
					<img
						alt=""
						src={shoe.image_url}
						loading="lazy"
						className="size-full bg-shoe-image object-contain"
					/>
				) : (
					<ShoesIcon className="text-muted-foreground" />
				)}
			</span>
			<span className="min-w-0 text-sm font-medium">
				<span className="line-clamp-2 break-words">{shoe.name}</span>
				<span className="text-muted-foreground text-xs tabular-nums">
					{number.format(wear(shoe))} {wearsByDistance(shoe.sport) ? "km" : "h"}
				</span>
			</span>
		</button>
	));
}

// Match brand names in the shoe title without storing a separate brand field.
const brandLogos: Record<string, string> = {
	Altra: "/shoe-brands/altra.png",
	Scarpa: "/shoe-brands/scarpa.png",
	Dynafit: "/shoe-brands/dynafit.png",
	Nnormal: "/shoe-brands/nnormal.png",
	Norda: "/shoe-brands/norda.png",
};

function BrandLogo({ name }: { name: string }) {
	const brand =
		Object.keys(brandLogos).find((key) => name.toLowerCase().includes(key.toLowerCase())) ??
		name.trim().split(/\s+/)[0];
	const src = brandLogos[brand];
	return src ? (
		<img
			src={src}
			alt={brand}
			className="h-10 w-20 shrink-0 rounded bg-shoe-brand object-contain p-1 dark:bg-transparent"
		/>
	) : (
		<span
			title={brand}
			aria-hidden
			className="bg-muted text-muted-foreground grid h-8 w-14 shrink-0 place-items-center rounded text-sm font-black italic tracking-tight"
		>
			{brand.slice(0, 2).toUpperCase()}
		</span>
	);
}

function Summary({ shoe, onEdit }: { shoe: Shoe; onEdit: () => void }) {
	const count = shoe.activities_aggregate.aggregate?.count ?? 0;
	const distance = wearsByDistance(shoe.sport);
	const stats = [
		...(distance
			? [{ label: "Distance", icon: glyphs.distance, value: number.format(lifetimeKm(shoe)), unit: "km" }]
			: []),
		{ label: "Time", icon: glyphs.duration, value: number.format(lifetimeHours(shoe)), unit: "h" },
		...(distance
			? [
					{
						label: "Ascent",
						icon: glyphs.mountain,
						value: Math.round(lifetimeElevationM(shoe)).toLocaleString(),
						unit: "m",
					},
				]
			: []),
		{ label: "Activities", icon: glyphs.sessions, value: count.toLocaleString() },
		...(!distance && count
			? [
					{
						label: "Average session",
						icon: glyphs.duration,
						value: String(Math.round((lifetimeHours(shoe) * 60) / count)),
						unit: "min",
					},
				]
			: []),
	];
	return (
		<Card className="@container shrink-0 gap-0 py-0">
			<div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-3 @3xl:grid-cols-[minmax(0,max-content)_auto_1fr] @4xl:gap-x-5">
				<div className="flex min-w-0 items-center gap-3">
					<BrandLogo name={shoe.name} />
					<h1 className="line-clamp-2 text-lg font-semibold leading-tight" title={shoe.name}>
						{shoe.name}
					</h1>
				</div>
				<div className="col-span-2 row-start-2 mt-3 flex flex-wrap items-center gap-3 border-t pt-3 @3xl:col-span-1 @3xl:col-start-2 @3xl:row-start-1 @3xl:mt-0 @3xl:border-t-0 @3xl:border-l @3xl:py-2 @3xl:pl-4 @4xl:gap-6">
					{stats.map((stat) => (
						<SummaryStat key={stat.label} stat={stat} color={categoryColor[shoe.sport]} />
					))}
				</div>
				<ShoeActions shoe={shoe} onEdit={onEdit} />
			</div>
		</Card>
	);
}

export function Shoes() {
	const shoes = useShoes();
	const activities = useActivities();
	const [expanded, setExpanded] = useState<Partial<Record<ShoeSport, boolean>>>({});
	const [selectedId, setSelectedId] = useState<Shoe["id"] | null>(null);
	const [editor, setEditor] = useState<{ sport: ShoeSport; shoe?: Shoe } | null>(null);
	const groups = SHOE_SPORTS.map((sport) => {
		const pairs = (shoes.data?.shoes ?? [])
			.filter((shoe) => shoe.sport === sport)
			.sort((a, b) => wear(b) - wear(a));
		return {
			sport,
			active: pairs.filter((s) => !s.archived),
			archived: pairs.filter((s) => s.archived),
		};
	});
	const visible = groups.flatMap(({ sport, active, archived }) =>
		expanded[sport] ? [...active, ...archived] : active,
	);
	const selected = visible.find((s) => s.id === selectedId) ?? visible[0];
	const pick = (shoe: Shoe) => setSelectedId(shoe.id);
	const history = (activities.data?.activities ?? [])
		.filter((a) => selected && String(a.shoe_id) === String(selected.id) && a.start_time)
		.sort((a, b) => Date.parse(b.start_time!) - Date.parse(a.start_time!));

	return (
		<div className="grid gap-4 p-(--page-padding) lg:h-svh lg:grid-cols-[22rem_minmax(0,1fr)] lg:grid-rows-1">
			<aside className="max-h-72 min-h-0 space-y-4 overflow-y-auto lg:max-h-none">
				{groups.map(({ sport, active, archived }) => {
					const Icon = categoryIcon[sport];
					const open = !!expanded[sport];
					return (
						<section key={sport} className="space-y-2">
							<div className="flex items-center gap-2">
								<Icon size={16} style={{ color: categoryColor[sport] }} />
								<h2 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
									{cap(sport)}
								</h2>
								<span className="bg-border h-px flex-1" />
								<Button
									size="icon"
									variant="ghost"
									className="size-7"
									aria-label={`Add ${sport} shoe`}
									title={`Add ${sport} shoe`}
									onClick={() => setEditor({ sport })}
								>
									<Plus />
								</Button>
							</div>
							<ShoeList pairs={active} selected={selected} onSelect={pick} />
							{archived.length > 0 && (
								<Button
									variant="ghost"
									size="sm"
									className="text-muted-foreground w-full justify-between"
									aria-expanded={open}
									aria-label={`${open ? "Hide" : "Show"} archived ${sport} shoes`}
									onClick={() => {
										if (open && selected?.sport === sport && selected.archived)
											setSelectedId(active[0]?.id ?? null);
										setExpanded((prev) => ({ ...prev, [sport]: !open }));
									}}
								>
									{open ? "Hide" : "Show"} archived · {archived.length}
									<ChevronDown className={cn("transition-transform", open && "rotate-180")} />
								</Button>
							)}
							{open && <ShoeList pairs={archived} selected={selected} onSelect={pick} />}
						</section>
					);
				})}
			</aside>
			<div className="flex min-h-0 min-w-0 flex-col gap-4">
				{!selected ? (
					<Card className="text-muted-foreground flex-1 items-center justify-center text-sm">
						{shoes.isPending
							? "Loading shoes…"
							: shoes.isError
								? "Could not load shoes."
								: "No active shoes."}
						{shoes.isSuccess && (
							<Button variant="outline" onClick={() => setEditor({ sport: "running" })}>
								<Plus /> Add shoe
							</Button>
						)}
					</Card>
				) : (
					<>
						<Summary
							shoe={selected}
							onEdit={() => setEditor({ sport: selected.sport, shoe: selected })}
						/>
						{activities.isSuccess ? (
							<ShoeHistory
								key={selected.id}
								shoe={selected}
								history={history}
								activities={activities.data.activities}
								pairs={shoes.data?.shoes.filter((s) => s.sport === selected.sport) ?? []}
							/>
						) : (
							<p>{activities.isPending ? "Loading activities…" : "Could not load activities."}</p>
						)}
					</>
				)}
			</div>
			{editor && (
				<ShoeDialog
					open
					shoe={editor.shoe}
					defaultSport={editor.sport}
					onOpenChange={(open) => {
						if (!open) setEditor(null);
					}}
				/>
			)}
		</div>
	);
}
