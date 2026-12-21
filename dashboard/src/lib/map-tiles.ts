import { palette, series } from "@/theme/colors";
// Basemaps shared by the activity detail route map and the calendar hover
// preview, both from Stadia Maps.
//
// CARTO is deliberately not used: it now stamps "API KEY REQUIRED" across
// keyless tiles, which still return HTTP 200 so the failure is silent.
//
// Stadia serves localhost unauthenticated, but any other origin gets a 401
// error tile. For deploys, either allowlist the domain on the Stadia account
// (no code change) or set VITE_STADIA_API_KEY, which is appended below.
const apiKey = import.meta.env.VITE_STADIA_API_KEY as string | undefined;
const suffix = apiKey ? `?api_key=${apiKey}` : "";

// `{r}` expands to "@2x" when Leaflet's detectRetina is on, which fetches the
// next zoom level's tiles and draws them at half size: same framing, twice the
// detail. Both styles serve @2x.

// Muted dark basemap; enough shape to place a route without competing with it.
export const STADIA_DARK_TILE_URL = `https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png${suffix}`;

// Satellite imagery with peak names and elevations baked in.
export const STADIA_SATELLITE_TILE_URL = `https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg${suffix}`;

export const STADIA_MAX_ZOOM = 20;

export const STADIA_ATTRIBUTION =
	'&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// Route stroke colour, themeable via the `--route` custom property. Leaflet and
// MapTiler both want a concrete colour string, so resolve it from the document
// instead of handing them a var() reference.
export function routeColor(): string {
	if (typeof document === "undefined") return ROUTE_COLOR_FALLBACK;
	const value = getComputedStyle(document.documentElement)
		.getPropertyValue("--route")
		.trim();
	return value || ROUTE_COLOR_FALLBACK;
}

const ROUTE_COLOR_FALLBACK = palette.routeFallback;

// Casing drawn under routes: the page background, so the line reads as cut out
// of the map. The theme defines it in oklch, which MapLibre cannot parse, so
// paint it to a 1×1 canvas and read back plain rgb.
export function routeCasingColor(): string {
	if (typeof document === "undefined") return CASING_COLOR_FALLBACK;
	const value = getComputedStyle(document.documentElement)
		.getPropertyValue("--background")
		.trim();
	const context = document.createElement("canvas").getContext("2d");
	if (!value || !context) return CASING_COLOR_FALLBACK;
	context.fillStyle = value;
	context.fillRect(0, 0, 1, 1);
	const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
	return `rgb(${r}, ${g}, ${b})`;
}

const CASING_COLOR_FALLBACK = palette.casingFallback;

// A range picked on the activity profile, drawn over the route and shaded on
// the profile. Kanagawa autumnYellow, the theme's yellow elsewhere too.
export const SELECTION_COLOR = series.map.selection;
