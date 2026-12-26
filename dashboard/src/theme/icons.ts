import { createElement, type ComponentType, type CSSProperties } from "react";
import { Icon } from "@iconify/react";
import * as Lucide from "lucide-react";

// Keep native Lucide props and refs for the UI primitives.
export const controls = {
	Archive: Lucide.Archive,
	ArchiveRestore: Lucide.ArchiveRestore,
	ArrowDown: Lucide.ArrowDown,
	ArrowUp: Lucide.ArrowUp,
	ArrowUpDown: Lucide.ArrowUpDown,
	Bookmark: Lucide.Bookmark,
	CalendarDays: Lucide.CalendarDays,
	Check: Lucide.Check,
	ChevronDown: Lucide.ChevronDown,
	ChevronLeft: Lucide.ChevronLeft,
	ChevronRight: Lucide.ChevronRight,
	ChevronUp: Lucide.ChevronUp,
	ChevronsRight: Lucide.ChevronsRight,
	ChevronsUpDown: Lucide.ChevronsUpDown,
	ClipboardList: Lucide.ClipboardList,
	ImagePlus: Lucide.ImagePlus,
	CoachIcon: Lucide.Sparkles,
	CloudLightning: Lucide.CloudLightning,
	Flag: Lucide.Flag,
	LayoutDashboard: Lucide.LayoutDashboard,
	Loader2: Lucide.Loader2,
	Map: Lucide.Map,
	Minus: Lucide.Minus,
	Palette: Lucide.Palette,
	PanelLeftIcon: Lucide.PanelLeftIcon,
	PanelsTopLeft: Lucide.PanelsTopLeft,
	Pencil: Lucide.Pencil,
	Plus: Lucide.Plus,
	Search: Lucide.Search,
	Snowflake: Lucide.Snowflake,
	Sun: Lucide.Sun,
	Trash2: Lucide.Trash2,
	X: Lucide.X,
	ShoesIcon: Lucide.SportShoe,
	SettingsIcon: Lucide.Settings,
	ProfileIcon: Lucide.UserRound,
	SegmentsIcon: Lucide.Waypoints,
	JournalIcon: Lucide.NotebookPen,
	WeekNoteIcon: Lucide.Info,
	DragIcon: Lucide.GripVertical,
	ExpandIcon: Lucide.Maximize2,
	CollapseIcon: Lucide.Minimize2,
	Megaphone: Lucide.Megaphone,
};
export const {
	Archive,
	ArchiveRestore,
	ArrowDown,
	ArrowUp,
	ArrowUpDown,
	Bookmark,
	CalendarDays,
	Check,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	ChevronUp,
	ChevronsRight,
	ChevronsUpDown,
	ClipboardList,
	ImagePlus,
	CoachIcon,
	CloudLightning,
	Flag,
	LayoutDashboard,
	Loader2,
	Map,
	Minus,
	Palette,
	PanelLeftIcon,
	PanelsTopLeft,
	Pencil,
	Plus,
	Search,
	Snowflake,
	Sun,
	Trash2,
	X,
	ShoesIcon,
	SettingsIcon,
	ProfileIcon,
	SegmentsIcon,
	JournalIcon,
	WeekNoteIcon,
	DragIcon,
	ExpandIcon,
	CollapseIcon,
	Megaphone,
} = controls;

export type IconComponent = ComponentType<{
	className?: string;
	size?: number;
	style?: CSSProperties;
}>;

// Adapts an Iconify icon to our lucide-compatible IconComponent shape so the
// categoryIcon map can mix lucide and Iconify glyphs transparently.
export function iconifyIcon(name: string): IconComponent {
	return ({ className, size = 24, style }) =>
		createElement(Icon, {
			icon: name,
			width: size,
			height: size,
			className,
			style,
		});
}

// Tabler for sports and metrics, with specialist climbing glyphs where Tabler lacks a match.
export const glyphNames = {
	running: "tabler:run",
	skiing: "tabler:ski-jumping",
	strength: "tabler:barbell",
	mobility: "tabler:yoga",
	hiking: "tabler:trekking",
	swimming: "tabler:swimming",
	cycling: "tabler:bike",
	other: "tabler:heartbeat",
	allSports: "tabler:stack-2",
	race: "tabler:laurel-wreath",
	distance: "tabler:route",
	duration: "tabler:clock",
	pace: "tabler:gauge",
	heartRate: "tabler:heart",
	energy: "tabler:flame",
	sessions: "tabler:repeat",
	road: "tabler:road",
	treadmill: "tabler:treadmill",
	trail: "tabler:trees",
	mountain: "tabler:mountain",
	climbing: "mdi:rock-climbing",
	boulder: "game-icons:stone-pile",
	climbingRoute: "game-icons:mountain-climbing",
} as const;
// Create each component once: changing identity on render remounts Iconify.
export const glyphs = Object.fromEntries(
	Object.entries(glyphNames).map(([role, name]) => [role, iconifyIcon(name)]),
) as Record<keyof typeof glyphNames, IconComponent>;
