import { kanagawa } from "./kanagawa";
// Non-Kanagawa literals required for branding, map contrast and fallbacks.
export const custom = {
	markerWhite: "#fff",
	black: "#000",
	neutral400: "#a1a1a1",
	neutral900: "#171717",
	routeFallback: "#2F7DF6",
	casingFallback: "#09090b",
	unknownReadiness: "#6B7280",
	nhostBlue: "#007cc2",
	muscleLight: "#71717a",
	muscleMiddle: "#52525b",
	muscleDark: "#3f3f46",
} as const;
export const palette = { ...kanagawa, ...custom };
const recoveryColor = "dragonGray2";
export const weekColors = {
	B: "oniViolet",
	I: "sakuraPink",
	R: recoveryColor,
	S: "dragonOrange2",
	T: recoveryColor,
	G: "fujiWhite",
} as const satisfies Record<string, keyof typeof kanagawa>;
// Aliases (e.g. card -> sidebar) stay linked when their target changes.
export const roles = {
	background: "dragonBlack1",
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
	"calendar-day": "dragonBlack4",
	"muted-foreground": "dragonGray",
	accent: "dragonBlack5",
	"accent-foreground": "foreground",
	destructive: "dragonRed",
	"destructive-foreground": "markerWhite",
	overlay: "black",
	"shoe-image": "markerWhite",
	"shoe-placeholder": "neutral400",
	"shoe-brand": "neutral900",
	"readiness-marker": "markerWhite",
	"filter-active": "markerWhite",
	plan: "dragonPink",
	race: "roninYellow",
	route: "dragonBlue2",
	border: "dragonBlack5",
	input: "dragonBlack6",
	ring: "dragonBlue2",
	sidebar: "dragonBlack3",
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
	map: {
		marker: palette.markerWhite,
		routeFallback: palette.routeFallback,
		casingFallback: palette.casingFallback,
		selection: palette.autumnYellow,
		selectionText: palette.sumiInk3,
	},
} as const;

export const activityColors = {
	running: palette.dragonBlue,
	climbing: palette.autumnYellow,
	skiing: palette.lightBlue,
	strength: palette.autumnRed,
	mobility: palette.oniViolet2,
	hiking: palette.autumnGreen,
	swimming: palette.waveAqua2,
	cycling: palette.oniViolet,
	other: palette.fujiGray,
} as const;

export const readinessTiers = {
	POOR: palette.autumnRed,
	LOW: palette.roninYellow,
	MODERATE: palette.autumnYellow,
	GOOD: palette.waveAqua2,
	VERY_GOOD: palette.autumnGreen,
	HIGH: palette.autumnGreen,
	PRIME: palette.springGreen,
	NONE: palette.unknownReadiness,
} as const;

export const sleepStages = {
	deep: palette.waveBlue2,
	light: palette.crystalBlue,
	rem: palette.oniViolet,
	awake: palette.sakuraPink,
} as const;
type PlannerToken = keyof typeof kanagawa;
export function weekRail(token: PlannerToken) {
	return {
		borderColor: `var(--${token})`,
		borderLeftWidth: 5,
	};
}
export function timelineMark(type: keyof typeof weekColors, current: boolean) {
	const accent = `var(--${weekColors[type]})`;
	if (type === "G") {
		// The square tile scales to the mark's inner height, including in Theme swatches.
		const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 2"><path fill="${kanagawa[weekColors.G]}" opacity="${current ? 0.22 : 0.1}" d="M0 0h1v1H0zM1 1h1v1H1z"/></svg>`;
		return {
			borderColor: accent,
			backgroundColor: "transparent",
			backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(tile)}")`,
			backgroundSize: "auto 100%",
			backgroundRepeat: "repeat-x",
			backgroundPosition: "center",
		};
	}
	return {
		borderColor: accent,
		backgroundColor: `color-mix(in srgb, ${accent} ${current ? 18 : 8}%, transparent)`,
		color: accent,
		filter: current ? undefined : "saturate(0.3)",
	};
}

export const gradeColors = {
	0: palette.crystalBlue,
	3: palette.waveAqua2,
	8: palette.carpYellow,
	15: palette.surimiOrange,
	25: palette.peachRed,
	35: palette.autumnRed,
} as const;
export const terrainFallbacks = [
	palette.waveAqua2,
	palette.autumnYellow,
	palette.oniViolet,
	palette.dragonBlue,
	palette.sakuraPink,
];

export const heartRateGradient = { top: 0.5, bottom: 0.05 };

// Follow the same alias chain that CSS uses, including linked roles like card → sidebar.
export function roleToken(role: keyof typeof roles): keyof typeof palette {
	let name: string = roles[role];
	const seen = new Set<string>();
	while (Object.hasOwn(roles, name)) {
		if (seen.has(name)) throw new Error("Circular theme alias: " + name);
		seen.add(name);
		name = roles[name as keyof typeof roles];
	}
	if (!Object.hasOwn(palette, name))
		throw new Error("Unknown palette token: " + name);
	return name as keyof typeof palette;
}
