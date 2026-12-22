import { weekTypes } from "@/components/planner/model";
import { type CSSProperties, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NhostLogo } from "@/components/nhost-logo";
import { useJournalKindsQuery } from "@/graphql/hooks";
import { categoryColor, sportColor } from "@/lib/activity-types";
import { GRADE_BANDS } from "@/lib/grade";
import { FALLBACK_KIND, journalIcon } from "@/lib/journal";
import { TIER_COLOR } from "@/lib/readiness";
import { SLEEP_STAGE_COLORS } from "@/lib/sleep";
import {
	weekColors,
	timelineMark,
	custom,
	palette,
	roles,
	roleToken,
	series,
	terrainFallbacks,
	heartRateGradient,
} from "@/theme/colors";
import {
	controls,
	glyphNames,
	glyphs,
	type IconComponent,
	Search,
} from "@/theme/icons";
import { kanagawa } from "@/theme/kanagawa";

type Section = "Dashboard" | "Kanagawa" | "Icons";
type Item = {
	name: string;
	value: string;
	source?: string;
	icon?: IconComponent;
	swatch?: CSSProperties;
};
type Group = { section: Section; title: string; items: Item[] };
const namesByHex = new Map<string, string>(
	Object.entries(palette).map(([name, value]) => [value, name]),
);
function swatches(title: string, values: Record<string, string>): Group {
	return {
		section: "Dashboard",
		title,
		items: Object.entries(values).map(([name, value]) => ({
			name,
			value,
			source: namesByHex.get(value),
		})),
	};
}
const dashboard: Group[] = [
	{
		section: "Dashboard",
		title: "Interface",
		items: Object.entries(roles).map(([name, target]) => {
			const token = roleToken(name as keyof typeof roles);
			return {
				name: `--${name}`,
				source: target === token ? token : `--${target} → ${token}`,
				value: palette[token],
			};
		}),
	},
	swatches("Activities", categoryColor),
	swatches(
		"Week types",
		Object.fromEntries(
			Object.entries(weekTypes).map(([code, name]) => [
				code + " · " + name,
				palette[weekColors[code as keyof typeof weekColors]],
			]),
		),
	),
	swatches(
		"Charts & maps",
		Object.fromEntries(
			Object.entries(series).flatMap(([group, values]) =>
				Object.entries(values).map(([name, value]) => [
					`${group}.${name}`,
					value,
				]),
			),
		),
	),
	swatches(
		"Terrain fallbacks",
		Object.fromEntries(
			terrainFallbacks.map((color, i) => ["Fallback " + (i + 1), color]),
		),
	),
	{
		section: "Dashboard",
		title: "Week timeline",
		items: Object.entries(weekColors).flatMap(([code, token]) =>
			[false, true].map((inactive) => ({
				name:
					weekTypes[code as keyof typeof weekTypes] +
					(inactive ? " · inactive" : " · current"),
				value: token,
				swatch: timelineMark(code as keyof typeof weekColors, !inactive),
			})),
		),
	},
	swatches(
		"Sport saturation · variants",
		Object.fromEntries(
			Object.keys(categoryColor).map((name) => [name, sportColor(name)]),
		),
	),
	{
		section: "Dashboard",
		title: "Heart rate zone fill",
		items: Object.entries(heartRateGradient).map(([name, opacity]) => ({
			name: name + " · " + opacity * 100 + "%",
			value: series.activity.heartRateZones,
			swatch: { opacity },
		})),
	},
	swatches("Sleep stages", SLEEP_STAGE_COLORS),
	swatches("Readiness tiers", TIER_COLOR),
	swatches(
		"Grade bands",
		Object.fromEntries(GRADE_BANDS.map((b) => [b.label, b.color])),
	),
	swatches("Custom colours & fallbacks", custom),
];
const groups: Group[] = [...dashboard];
for (const group of ["Dragon", "Wave & shared", "Lotus"]) {
	const items = Object.entries(kanagawa)
		.filter(([name]) => {
			const family = name.startsWith("dragon")
				? "Dragon"
				: name.startsWith("lotus")
					? "Lotus"
					: "Wave & shared";
			return group === family;
		})
		.map(([name, value]) => ({ name, value }));
	groups.push({ section: "Kanagawa", title: group, items });
}
groups.push(
	{
		section: "Icons",
		title: "Sports & metrics · Iconify",
		items: Object.entries(glyphNames).map(([name, value]) => ({
			name,
			value,
			icon: glyphs[name as keyof typeof glyphs],
		})),
	},
	{
		section: "Icons",
		title: "Navigation & controls · Lucide",
		items: Object.entries(controls).map(([name, icon]) => ({
			name,
			value: "lucide-react",
			icon,
		})),
	},
	{
		section: "Icons",
		title: "Brand",
		items: [{ name: "Nhost", value: "Local SVG", icon: NhostLogo }],
	},
);

function Tile({ item }: { item: Item }) {
	const { name, value, source, icon: Icon } = item;
	return (
		<div className="flex min-w-0 items-center gap-3 rounded-lg border p-2.5">
			{Icon ? (
				<span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted/50">
					<Icon className="size-5" />
				</span>
			) : (
				<span
					className="size-10 shrink-0 rounded-md border border-foreground/10"
					style={{ backgroundColor: value, ...item.swatch }}
				/>
			)}
			<div className="min-w-0">
				<div className="break-all text-sm font-medium">{name}</div>
				{source && source !== name && (
					<div className="break-all text-xs text-muted-foreground">
						{source}
					</div>
				)}
				<code className="block break-all text-xs text-muted-foreground">
					{value}
				</code>
			</div>
		</div>
	);
}

function ReferenceColumn({
	section,
	groups,
	query,
}: {
	section: Section;
	groups: Group[];
	query: string;
}) {
	const visible = groups
		.filter((group) => group.section === section)
		.map((group) => ({
			...group,
			items: group.items.filter((item) =>
				[group.title, item.name, item.value, item.source]
					.join(" ")
					.toLowerCase()
					.includes(query),
			),
		}))
		.filter((group) => group.items.length);

	return (
		<section
			aria-label={section}
			className="min-w-0 space-y-4 lg:overflow-y-auto lg:pr-1 [scrollbar-width:thin]"
		>
			{section !== "Icons" && (
				<div className="sticky top-0 z-10 bg-background pb-1 text-sm font-medium text-muted-foreground">
					{section === "Dashboard" ? (
						"In use · Dashboard"
					) : (
						<a
							href="https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua"
							className="hover:underline"
						>
							Kanagawa · {Object.keys(kanagawa).length} colours
						</a>
					)}
				</div>
			)}
			{visible.map((group) => (
				<Card key={group.title} className="gap-3 p-4">
					<h2 className="font-semibold">
						{group.title}{" "}
						<span className="ml-1 text-sm font-normal text-muted-foreground">
							{group.items.length}
						</span>
					</h2>
					<div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-2">
						{group.items.map((item) => (
							<Tile key={item.name} item={item} />
						))}
					</div>
				</Card>
			))}
			{!visible.length && (
				<p className="py-10 text-center text-sm text-muted-foreground">
					No matches in {section}.
				</p>
			)}
		</section>
	);
}

export function Theme() {
	const [section, setSection] = useState("Colours");
	const [search, setSearch] = useState("");
	const journal = useJournalKindsQuery();
	const kinds = [
		...(journal.data ?? []),
		{ ...FALLBACK_KIND, label: "Fallback" },
	];
	const query = search.trim().toLowerCase();
	const all: Group[] = [
		...groups,
		swatches(
			"Journal",
			Object.fromEntries(kinds.map((kind) => [kind.label, kind.color])),
		),
		{
			section: "Icons",
			title: "Journal",
			items: kinds.map((kind) => ({
				name: kind.label,
				value: kind.icon,
				icon: journalIcon(kind.icon),
			})),
		},
	];
	return (
		<main className="p-(--page-padding)">
			<Tabs
				value={section}
				onValueChange={(value) => {
					setSection(value);
					setSearch("");
				}}
				className="gap-4 lg:h-(--page-content-height)"
			>
				<div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-background py-1">
					<TabsList aria-label="Theme reference">
						<TabsTrigger value="Colours">Colours</TabsTrigger>
						<TabsTrigger value="Icons">Icons</TabsTrigger>
					</TabsList>
					<label className="relative w-full sm:w-72">
						<Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
						<Input
							type="search"
							className="pl-9"
							aria-label="Filter reference"
							placeholder={
								section === "Icons"
									? "Find an icon…"
									: "Find a name or hex value…"
							}
							value={search}
							onChange={(event) => setSearch(event.target.value)}
						/>
					</label>
				</div>
				{journal.isError && (
					<p role="alert" className="text-sm text-muted-foreground">
						Journal kinds could not be loaded.
					</p>
				)}
				<TabsContent
					value="Colours"
					className="grid min-h-0 gap-4 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] data-[state=inactive]:hidden"
				>
					<ReferenceColumn section="Dashboard" groups={all} query={query} />
					<ReferenceColumn section="Kanagawa" groups={all} query={query} />
				</TabsContent>
				<TabsContent value="Icons" className="min-h-0 overflow-y-auto">
					<ReferenceColumn section="Icons" groups={all} query={query} />
				</TabsContent>
			</Tabs>
		</main>
	);
}
