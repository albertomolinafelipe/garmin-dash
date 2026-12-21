import { palette } from "@/theme/colors";
// Sleep-stage colours, shared by the overview sleep chart and the activity-page
// donut. Blue for asleep (dark deep, lighter light), fuchsia for the rest (dark
// REM, light awake) — muted to sit with the Kanagawa theme.
export const SLEEP_STAGE_COLORS = {
	deep: palette.waveBlue2, // waveBlue2
	light: palette.crystalBlue, // crystalBlue
	rem: palette.oniViolet, // oniViolet
	awake: palette.sakuraPink, // sakuraPink
} as const;
