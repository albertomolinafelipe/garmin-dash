import { kanagawa } from "./kanagawa";
// Non-Kanagawa literals required for branding, map contrast and fallbacks.
export const custom = {
	markerWhite: "#fff",
	routeFallback: "#2F7DF6",
	casingFallback: "#09090b",
	unknownReadiness: "#6B7280",
	nhostBlue: "#007cc2",
	muscleLight: "#71717a",
	muscleMiddle: "#52525b",
	muscleDark: "#3f3f46",
} as const;
export const palette = { ...kanagawa, ...custom };
export const blockColors = {
	Base: "dragonGreen",
	Build: "dragonBlue2",
	Specific: "dragonPink",
	Recovery: "dragonGray2",
	Taper: "dragonOrange",
} as const satisfies Record<string, keyof typeof kanagawa>;
// Aliases (e.g. card -> sidebar) stay linked when their target changes.
export const roles = {
	background: "dragonBlack3",
	foreground: "dragonWhite",
	card: "sidebar",
	"card-foreground": "foreground",
	popover: "dragonBlack4",
	"popover-foreground": "foreground",
	primary: "dragonWhite",
	"primary-foreground": "dragonBlack0",
	secondary: "dragonBlack5",
	"secondary-foreground": "foreground",
	muted: "dragonBlack5",
	"muted-foreground": "dragonGray",
	accent: "dragonBlack5",
	"accent-foreground": "foreground",
	destructive: "dragonRed",
	plan: "dragonPink",
	race: "dragonYellow",
	route: "dragonBlue2",
	border: "dragonBlack5",
	input: "dragonBlack6",
	ring: "dragonBlue2",
	sidebar: "dragonBlack1",
	"sidebar-foreground": "foreground",
	"sidebar-primary": "primary",
	"sidebar-primary-foreground": "primary-foreground",
	"sidebar-accent": "dragonBlack4",
	"sidebar-accent-foreground": "foreground",
	"sidebar-border": "border",
	"sidebar-ring": "ring",
} as const;
export function applyTheme(root: HTMLElement) {
	for (const [name, value] of Object.entries(palette))
		root.style.setProperty("--" + name, value);
	if (root.classList.contains("dark")) {
		for (const [name, target] of Object.entries(roles))
			root.style.setProperty("--" + name, "var(--" + target + ")");
	}
}

// Chart and map roles shared by every panel that renders the same series.
export const series = {
	readiness: {
		score: palette.autumnGreen,
		acuteLoad: palette.autumnRed,
		recovery: palette.waveAqua2,
		stress: palette.sakuraPink,
	},
	hrv: {
		lastNight: palette.crystalBlue,
		weekly: palette.autumnYellow,
		baseline: palette.oniViolet,
	},
	sleep: { score: palette.autumnYellow },
	load: { acute: palette.autumnRed, chronic: palette.crystalBlue },
	status: {
		positive: palette.autumnGreen,
		caution: palette.autumnYellow,
		negative: palette.autumnRed,
	},
	gap: { you: palette.crystalBlue, strava: palette.surimiOrange },
	activity: {
		heartRate: palette.waveRed,
		heartRateZones: palette.autumnRed,
		elevation: palette.waveAqua2,
		vertical: palette.sakuraPink,
	},
	terrain: {
		treadmill: palette.oniViolet,
		trail: palette.autumnGreen,
		mountain: palette.autumnYellow,
		hiking: palette.lightBlue,
	},
	map: { selection: palette.autumnYellow, selectionText: palette.sumiInk3 },
} as const;
