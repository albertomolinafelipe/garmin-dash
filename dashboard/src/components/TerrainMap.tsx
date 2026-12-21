import { palette } from "@/theme/colors";
import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import mlcontour from "maplibre-contour";

import type { RouteSegment } from "@/lib/grade";
import { keepInView } from "@/lib/keep-in-view";
import {
	SELECTION_COLOR,
	routeCasingColor,
	routeColor,
} from "@/lib/map-tiles";

// A flat topographic map in the style of onthegomap.com: an OSM Liberty
// basemap with hillshading and contour lines drawn from a DEM in the browser.
//
// - Basemap: OpenFreeMap's "liberty" style (OpenMapTiles schema, no API key).
//   It already carries Natural Earth shaded relief for the low zooms.
// - Elevation: Mapterhorn terrarium tiles, used both for the hillshade layer
//   and, through maplibre-contour, to generate contour vector tiles in a
//   worker. Mapterhorn is global to z12; deeper zooms only exist in places, so
//   cap there and let MapLibre overzoom.

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
const DEM_URL = "https://tiles.mapterhorn.com/{z}/{x}/{y}.webp";
const DEM_MAX_ZOOM = 12;
const DEM_ATTRIBUTION =
	'<a href="https://mapterhorn.com/attribution">&copy; Mapterhorn</a>';

const ROUTE_SOURCE = "route";
const ROUTE_LAYER = "route-line";
const CASING_LAYER = "route-casing";

const RANGE_SOURCE = "range";
const RANGE_LAYER = "range-line";

// The profile's selected stretch as one highlighted line, or nothing.
function rangeData(
	range: { lat: number; lng: number }[] | null | undefined,
): GeoJSON.FeatureCollection {
	return {
		type: "FeatureCollection",
		features: range?.length
			? [
					{
						type: "Feature",
						properties: {},
						geometry: {
							type: "LineString",
							coordinates: range.map((point) => [point.lng, point.lat]),
						},
					},
				]
			: [],
	};
}

// Terrain layers go above landcover and below water and roads, so the relief
// shades the ground without muddying the line work drawn over it.
const TERRAIN_BEFORE_LAYER = "waterway_tunnel";
// Contour labels sit under the basemap's own labels.
const CONTOUR_LABEL_BEFORE_LAYER = "waterway_line_label";

const CONTOUR_COLOR = "hsl(24, 20%, 50%)";

// One DEM source per page: it owns the tile cache and the worker, and both the
// hillshade and contour sources read through it, so each DEM tile downloads once
// no matter how many maps mount.
let demSource: InstanceType<typeof mlcontour.DemSource> | null = null;
function getDemSource() {
	if (!demSource) {
		demSource = new mlcontour.DemSource({
			url: DEM_URL,
			encoding: "terrarium",
			maxzoom: DEM_MAX_ZOOM,
			worker: true,
		});
		demSource.setupMaplibre(maplibregl);
	}
	return demSource;
}

function boundsOf(track: { lat: number; lng: number }[]) {
	const bounds = new maplibregl.LngLatBounds();
	for (const point of track) bounds.extend([point.lng, point.lat]);
	return bounds;
}

// One LineString per grade segment, each carrying its own colour; without
// segments the whole track is a single line in the route colour.
function routeData(
	track: { lat: number; lng: number }[],
	segments: RouteSegment[] | undefined,
): GeoJSON.FeatureCollection {
	const lines = segments?.length
		? segments
		: [{ color: routeColor(), positions: track }];
	return {
		type: "FeatureCollection",
		features: lines.map((line) => ({
			type: "Feature",
			properties: { color: line.color },
			geometry: {
				type: "LineString",
				coordinates: line.positions.map((point) => [point.lng, point.lat]),
			},
		})),
	};
}

// Inserts before `id` when the basemap has that layer, else on top, so a
// renamed layer upstream degrades the stacking rather than throwing.
function beforeLayer(map: maplibregl.Map, id: string) {
	return map.getLayer(id) ? id : undefined;
}

function addTerrain(map: maplibregl.Map) {
	const dem = getDemSource();
	const terrainBefore = beforeLayer(map, TERRAIN_BEFORE_LAYER);

	map.addSource("dem", {
		type: "raster-dem",
		encoding: "terrarium",
		tiles: [dem.sharedDemProtocolUrl],
		tileSize: 512,
		maxzoom: DEM_MAX_ZOOM,
		attribution: DEM_ATTRIBUTION,
	});
	map.addLayer(
		{
			id: "hillshading",
			type: "hillshade",
			source: "dem",
			minzoom: 5,
			paint: {
				// Fade in from nothing at z5 (Natural Earth relief covers below), peak
				// mid-zoom, then ease off so close-ups don't turn muddy.
				"hillshade-exaggeration": [
					"interpolate",
					["exponential", 1.2],
					["zoom"],
					5,
					0,
					6,
					0.1,
					8,
					0.3,
					16,
					0.2,
					20,
					0.15,
				],
			},
		},
		terrainBefore,
	);

	// Contour spacing in metres per zoom, as [minor, major].
	map.addSource("contours", {
		type: "vector",
		maxzoom: 15,
		tiles: [
			dem.contourProtocolUrl({
				multiplier: 1,
				overzoom: 1,
				thresholds: {
					10: [100, 500],
					12: [50, 200],
					13: [20, 100],
					14: [10, 50],
					15: [5, 20],
				},
				elevationKey: "ele",
				levelKey: "level",
				contourLayer: "contours",
			}),
		],
	});
	// Major lines (level 1) are a touch wider and more opaque than minor ones.
	const major = [">", ["get", "level"], 0] as maplibregl.ExpressionSpecification;
	map.addLayer(
		{
			id: "contours",
			type: "line",
			source: "contours",
			"source-layer": "contours",
			minzoom: 10,
			layout: { "line-join": "round" },
			paint: {
				"line-color": CONTOUR_COLOR,
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					["case", major, 0.6, 0.5],
					14,
					["case", major, 1.2, 0.8],
				],
				"line-opacity": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					0,
					11,
					["case", major, 0.4, 0.3],
					14,
					["case", major, 0.3, 0.2],
				],
			},
		},
		terrainBefore,
	);
	map.addLayer(
		{
			id: "contour-labels",
			type: "symbol",
			source: "contours",
			"source-layer": "contours",
			minzoom: 11,
			filter: ["all", ["!=", ["get", "ele"], 0], major],
			layout: {
				"symbol-placement": "line",
				"text-anchor": "center",
				"text-size": ["interpolate", ["linear"], ["zoom"], 15, 9, 20, 11],
				"text-field": ["concat", ["number-format", ["get", "ele"], {}], " m"],
				"text-font": ["Noto Sans Regular"],
			},
			paint: {
				"text-color": "hsl(24, 20%, 45%)",
				"text-halo-color": "hsla(24, 20%, 95%, 0.5)",
				"text-halo-width": 1,
			},
		},
		beforeLayer(map, CONTOUR_LABEL_BEFORE_LAYER),
	);
}

function addRoute(
	map: maplibregl.Map,
	track: { lat: number; lng: number }[],
	segments: RouteSegment[] | undefined,
	lineWidth: number,
) {
	map.addSource(ROUTE_SOURCE, {
		type: "geojson",
		data: routeData(track, segments),
	});
	// Casing in the page background colour, so the route reads as cut out of the
	// map on any terrain.
	map.addLayer({
		id: CASING_LAYER,
		type: "line",
		source: ROUTE_SOURCE,
		layout: { "line-cap": "round", "line-join": "round" },
		paint: {
			"line-color": routeCasingColor(),
			"line-width": lineWidth * 2,
			"line-opacity": 0.9,
		},
	});
	map.addLayer({
		id: ROUTE_LAYER,
		type: "line",
		source: ROUTE_SOURCE,
		layout: { "line-cap": "round", "line-join": "round" },
		paint: {
			"line-color": ["get", "color"],
			"line-width": lineWidth,
			"line-opacity": 1,
		},
	});
}

// Adds the range line above the route on first use, then just swaps its data.
// Same width as the route, so the route casing frames it: only the colour changes.
function drawRange(
	map: maplibregl.Map,
	range: { lat: number; lng: number }[] | null | undefined,
) {
	const source = map.getSource(RANGE_SOURCE) as
		| maplibregl.GeoJSONSource
		| undefined;
	if (source) {
		source.setData(rangeData(range));
		return;
	}
	map.addSource(RANGE_SOURCE, { type: "geojson", data: rangeData(range) });
	map.addLayer({
		id: RANGE_LAYER,
		type: "line",
		source: RANGE_SOURCE,
		layout: { "line-cap": "round", "line-join": "round" },
		paint: { "line-color": SELECTION_COLOR, "line-width": 3.5, "line-opacity": 1 },
	});
}

export function TerrainMap({
	track,
	segments,
	marker,
	range,
	interactive = true,
	padding = 40,
}: {
	track: { lat: number; lng: number }[];
	// Grade-coloured pieces of the track; without them it draws in one colour.
	segments?: RouteSegment[];
	marker?: { lat: number; lng: number } | null;
	// Stretch selected on the activity profile, drawn highlighted over the route.
	range?: { lat: number; lng: number }[] | null;
	// Off for thumbnails: no panning, zooming or controls.
	interactive?: boolean;
	padding?: number;
}) {
	const container = useRef<HTMLDivElement>(null);
	const mapRef = useRef<maplibregl.Map | null>(null);
	const markerRef = useRef<maplibregl.Marker | null>(null);

	// Latest range, so the load handler can draw one picked before the style
	// finished loading.
	const rangeRef = useRef(range);
	rangeRef.current = range;
	useEffect(() => {
		const map = mapRef.current;
		// The route source doubles as the "style is ready" flag.
		if (map?.getSource(ROUTE_SOURCE)) drawRange(map, range);
	}, [range]);

	useEffect(() => {
		if (!container.current || track.length === 0) return;

		const map = new maplibregl.Map({
			container: container.current,
			style: STYLE_URL,
			bounds: boundsOf(track),
			fitBoundsOptions: { padding },
			interactive,
			// Thumbnails are too small for an attribution bar; the detail map keeps it.
			attributionControl: interactive ? { compact: true } : false,
			// Ctrl+scroll to zoom, two fingers to pan, like the Leaflet maps.
			cooperativeGestures: interactive,
		});
		mapRef.current = map;
		if (interactive) {
			map.addControl(
				new maplibregl.NavigationControl({ showCompass: false }),
				"top-right",
			);
		}

		const onLoad = () => {
			if (map.getSource(ROUTE_SOURCE)) return;
			addTerrain(map);
			addRoute(map, track, segments, interactive ? 3.5 : 3);
			drawRange(map, rangeRef.current);
		};
		// The style can already be loaded by the time we subscribe, in which case
		// "load" never fires and nothing would be added.
		if (map.isStyleLoaded()) onLoad();
		else map.on("load", onLoad);

		return () => {
			markerRef.current?.remove();
			markerRef.current = null;
			map.remove();
			mapRef.current = null;
		};
	}, [track, segments, interactive, padding]);

	useEffect(() => {
		const map = mapRef.current;
		if (!map) return;
		if (!marker) {
			markerRef.current?.remove();
			markerRef.current = null;
			return;
		}
		if (!markerRef.current) {
			const element = document.createElement("div");
			element.style.cssText = `width:12px;height:12px;border-radius:9999px;background:${routeColor()};border:2px solid ${palette.markerWhite};`;
			markerRef.current = new maplibregl.Marker({ element });
		}
		markerRef.current.setLngLat([marker.lng, marker.lat]).addTo(map);
		if (interactive) keepInView(map, marker);
	}, [marker, interactive]);

	return <div ref={container} className="h-full w-full" />;
}
