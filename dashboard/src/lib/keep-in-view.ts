// Pixels the hover marker must stay inside the map edge before the map pans.
export const KEEP_IN_VIEW_MARGIN = 40;

// The slice of a MapLibre map (or MapTiler's subclass of it) this needs, kept
// structural so both SDKs' Map types fit without sharing a maplibre version.
type PannableMap = {
	project(lngLat: [number, number]): { x: number; y: number };
	getContainer(): HTMLElement;
	panTo(lngLat: [number, number], options?: { duration?: number }): void;
};

// Pans to centre `point` when it sits within the margin of the map edge or
// beyond it, so the chart's hover marker never slides off screen. A marker
// already in view leaves the map alone, so it does not drift as the cursor moves.
export function keepInView(
	map: PannableMap,
	point: { lat: number; lng: number },
) {
	const lngLat: [number, number] = [point.lng, point.lat];
	const { x, y } = map.project(lngLat);
	const { clientWidth: width, clientHeight: height } = map.getContainer();
	const m = KEEP_IN_VIEW_MARGIN;
	if (x >= m && x <= width - m && y >= m && y <= height - m) return;
	map.panTo(lngLat, { duration: 300 });
}
