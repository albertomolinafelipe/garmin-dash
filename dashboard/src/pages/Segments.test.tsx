import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Segments } from "./Segments";

vi.mock("@/components/calendar/route-preview-map", () => ({
	RoutePreviewMap: () => <div data-testid="map" />,
}));
vi.mock("@/components/route-map", () => ({
	RouteMap: () => <div data-testid="route-map" />,
}));
vi.mock("@/components/segments/segment-elevation", () => ({
	SegmentElevation: ({ points }: { points: unknown[] }) => (
		<div data-testid="elevation">{points.length}</div>
	),
}));

// Which effort the profile was read from.
const profileRequests: (string | number | undefined)[] = [];
const sample = (elapsed_s: number, altitude_m: number) => ({
	elapsed_s,
	distance_m: elapsed_s * 3,
	altitude_m,
	hr: 150,
	geom: { coordinates: [0, 0] },
});

const segment = (id: number, name: string, count: number) => ({
	id,
	name,
	sport: "running",
	geom: { coordinates: [[0, 0], [1, 1]] },
	length_m: 5509,
	elevation_gain_m: 84,
	elevation_delta_m: 12,
	source_activity_id: null,
	created_at: "2026-01-01T00:00:00Z",
	efforts_aggregate: { aggregate: { count, min: { elapsed_s: 1471 } } },
});

const effort = (id: number, started_at: string, elapsed_s: number, name: string) => ({
	id,
	started_at,
	ended_at: started_at,
	elapsed_s,
	distance_m: 5509,
	avg_hr: 160,
	max_hr: 175,
	ascent_m: 84,
	activity: { id: id + 100, name, activity_type: "running", subtype: null },
});

const efforts: Record<string, ReturnType<typeof effort>[]> = {
	"2": [
		effort(1, "2026-03-12T08:00:00Z", 1471, "Morning run"),
		effort(2, "2026-02-04T08:00:00Z", 1488, "Tempo"),
		effort(3, "2026-04-01T08:00:00Z", 1600, "Easy"),
	],
	"1": [effort(4, "2026-01-10T08:00:00Z", 2000, "Hill day")],
};

const deleteMutate = vi.hoisted(() => vi.fn());

vi.mock("@/lib/segments", async (importOriginal) => ({
	...(await importOriginal<typeof import("@/lib/segments")>()),
	useDeleteSegment: () => ({ mutate: deleteMutate, isPending: false }),
	useSegments: () => ({
		data: { segments: [segment(2, "Vuelta PG", 3), segment(1, "Cerro Paredón", 1)] },
		isPending: false,
		isError: false,
	}),
	useSegmentEfforts: (id: string) => ({
		data: { segment_efforts: efforts[id] },
		isPending: false,
		isError: false,
	}),
	useEffortSamples: (effort: { id: string | number } | null) => {
		profileRequests.push(effort?.id);
		return {
			data: effort
				? { activity_samples: [sample(0, 600), sample(60, 620), sample(120, 640)] }
				: undefined,
		};
	},
}));

afterEach(() => {
	cleanup();
	deleteMutate.mockReset();
});

const renderPage = () =>
	render(
		<MemoryRouter initialEntries={["/segments"]}>
			<Segments />
		</MemoryRouter>,
	);

const activityColumn = () =>
	within(screen.getAllByRole("table")[0])
		.getAllByRole("row")
		.slice(1)
		.map((row) => within(row).getAllByRole("cell")[2].textContent);

describe("Segments page", () => {
	it("shows the newest segment's overview with length, climb, median and efforts", () => {
		renderPage();
		expect(screen.getByRole("tab", { name: /vuelta pg/i })).toHaveAttribute("aria-selected", "true");
		const overview = within(
			screen
				.getByRole("heading", { name: "Vuelta PG" })
				.closest<HTMLElement>('[data-slot="card"]') as HTMLElement,
		);
		expect(overview.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
			"5.51km",
			"84m",
			"24:48", // median
			"3efforts",
		]);
	});

	it("shows the selected segment on the full route map", () => {
		renderPage();
		expect(screen.getAllByTestId("route-map")).toHaveLength(1);
	});

	it("draws the elevation profile from the PR effort's samples", () => {
		profileRequests.length = 0;
		renderPage();
		expect(screen.getByTestId("elevation")).toHaveTextContent("3");
		// No source activity in the fixtures, so the PR (effort 1) is used.
		expect(profileRequests.at(-1)).toBe(1);
	});

	it("sorts efforts newest first or fastest first, the PR always leading", async () => {
		const user = userEvent.setup();
		renderPage();
		// "Morning run" is the PR, pinned first; the rest newest first.
		expect(activityColumn()).toEqual(["Morning run", "Easy", "Tempo"]);
		await user.click(screen.getByRole("button", { name: "Time" }));
		expect(activityColumn()).toEqual(["Morning run", "Tempo", "Easy"]);
		await user.click(screen.getByRole("button", { name: "Date" }));
		expect(activityColumn()).toEqual(["Morning run", "Easy", "Tempo"]);
	});

	it("switches segment from the chips", async () => {
		const user = userEvent.setup();
		renderPage();
		await user.click(screen.getByRole("tab", { name: /cerro paredón/i }));
		expect(screen.getByRole("heading", { name: "Cerro Paredón" })).toBeInTheDocument();
		expect(activityColumn()).toEqual(["Hill day"]);
	});

	it("deletes the selected segment on a second press, then shows the next one", async () => {
		vi.useFakeTimers({ shouldAdvanceTime: true });
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		deleteMutate.mockImplementation((_id, { onSuccess }) => onSuccess());
		renderPage();
		await user.click(screen.getByRole("button", { name: "Delete segment" }));
		expect(deleteMutate).not.toHaveBeenCalled();
		vi.advanceTimersByTime(500);
		await user.click(screen.getByRole("button", { name: /confirm: delete segment/i }));
		expect(deleteMutate).toHaveBeenCalledWith("2", expect.anything());
		// The mocked list still has it, but the URL now points at its neighbour.
		expect(screen.getByRole("tab", { name: /cerro paredón/i })).toHaveAttribute(
			"aria-selected",
			"true",
		);
		vi.useRealTimers();
	});
});
