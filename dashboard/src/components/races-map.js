import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useQueries } from "@tanstack/react-query";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, useMap, } from "react-leaflet";
import { graphQLClient } from "@/graphql/client";
import { ActivityDetailDocument, } from "@/graphql/generated";
import { STADIA_ATTRIBUTION, STADIA_MAX_ZOOM, STADIA_SATELLITE_TILE_URL, routeColor, } from "@/lib/map-tiles";
// Every race that resolved to an activity, drawn on one satellite map. Tracks
// come from the stream payload rather than the full-resolution samples: this is
// an overview, and one request per race is already plenty.
// The map mounts as soon as the first race resolves, so refit whenever another
// one lands; MapContainer's `bounds` prop only applies on mount.
function FitBounds({ bounds, count, }) {
    const map = useMap();
    useEffect(() => {
        map.fitBounds(bounds, { padding: [24, 24] });
    }, [map, bounds, count]);
    return null;
}
export function RacesMap({ races }) {
    const results = useQueries({
        queries: races.map((race) => ({
            queryKey: ["activity", race.activityId],
            queryFn: () => graphQLClient.request(ActivityDetailDocument, {
                id: race.activityId,
            }),
            select: (data) => data.activities_by_pk,
        })),
    });
    const routes = races.flatMap((race, i) => {
        const track = results[i].data?.activity_streams[0]?.payload?.track ?? [];
        if (track.length < 2)
            return [];
        return [
            {
                race,
                positions: track.map((p) => [p.lat, p.lng]),
            },
        ];
    });
    const pending = results.some((r) => r.isPending);
    if (routes.length === 0) {
        return (_jsx("div", { className: "text-muted-foreground flex h-full items-center justify-center text-sm", children: pending ? "Loading races…" : "No race routes with GPS yet." }));
    }
    const bounds = routes.flatMap((r) => r.positions);
    const color = routeColor();
    return (_jsxs(MapContainer, { bounds: bounds, boundsOptions: { padding: [24, 24] }, className: "route-map h-full w-full", children: [_jsx(FitBounds, { bounds: bounds, count: routes.length }), _jsx(TileLayer, { url: STADIA_SATELLITE_TILE_URL, detectRetina: true, maxNativeZoom: STADIA_MAX_ZOOM, attribution: STADIA_ATTRIBUTION, zIndex: 1 }), routes.map(({ race, positions }) => (_jsx(Polyline, { positions: positions, pathOptions: { color, weight: 3, opacity: 1 }, children: _jsx(Tooltip, { sticky: true, children: race.name }) }, race.id))), routes.map(({ race, positions }) => (_jsx(CircleMarker, { center: positions[0], radius: 5, pathOptions: {
                    color: "#fff",
                    weight: 2,
                    fillColor: color,
                    fillOpacity: 1,
                }, children: _jsx(Tooltip, { children: race.name }) }, `${race.id}-start`)))] }));
}
