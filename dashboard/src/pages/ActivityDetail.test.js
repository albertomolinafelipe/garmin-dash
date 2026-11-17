import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
afterEach(cleanup);
const save = vi.fn();
const activity = {
    id: "42",
    name: "Morning session",
    activity_type: "strength_training",
    subtype: null,
    start_time: "2026-07-20T08:00:00Z",
    duration_s: 3600,
    distance_m: null,
    elevation_gain_m: null,
    avg_speed_mps: null,
    avg_power_w: null,
    garmin_activity_id: "100",
    avg_hr: null,
    max_hr: null,
    calories: null,
    feeling: null,
    effort: null,
    food_during: null,
    food_after: null,
    caffeine: null,
    weather: null,
    notes: null,
    focus: null,
    hard_tries: null,
    strength_exercises: [{ exercise: "Squat", sets: 3, reps: 5, weight: 80 }],
    activity_streams: [],
};
vi.mock("@/lib/queries", () => ({
    useActivity: () => ({ data: activity, isPending: false, isError: false }),
    useActivitySamples: () => ({ data: { activity_samples: [] } }),
    useRacesByDay: () => new Map(),
    raceForStartTime: () => null,
    num: (value) => Number(value ?? 0),
}));
vi.mock("@/graphql/hooks", () => ({
    useFoodOptionsQuery: () => ({ data: { food_options: [] } }),
}));
vi.mock("@/lib/shoes", () => ({
    useShoes: () => ({ data: { shoes: [] }, isLoading: false, isError: false }),
}));
vi.mock("@/components/day-sleep-panel", () => ({ DaySleepPanel: () => null }));
vi.mock("@/components/annotations/use-annotation-save", () => ({
    useAnnotationSave: () => save,
}));
vi.mock("@/components/annotations/RunningAnnotation", () => ({
    RunningAnnotation: () => _jsx("div", { children: "Running editor" }),
}));
vi.mock("@/components/annotations/ClimbingAnnotation", () => ({
    ClimbingAnnotation: () => _jsx("div", { children: "Climbing editor" }),
}));
vi.mock("@/components/annotations/StrengthAnnotation", () => ({
    StrengthAnnotation: ({ activity: value }) => (_jsxs("div", { children: ["Strength editor: ", JSON.stringify(value.strength_exercises)] })),
}));
vi.mock("react-leaflet", () => ({
    CircleMarker: () => null,
    MapContainer: ({ children }) => (_jsx("div", { children: children })),
    Polyline: () => null,
    TileLayer: () => null,
}));
import { ActivityDetail } from "./ActivityDetail";
function renderPage() {
    return render(_jsx(MemoryRouter, { initialEntries: ["/activities/42"], children: _jsx(Routes, { children: _jsx(Route, { path: "/activities/:id", element: _jsx(ActivityDetail, {}) }) }) }));
}
describe("ActivityDetail annotations integration", () => {
    beforeEach(() => {
        save.mockReset();
        save.mockResolvedValue(true);
    });
    it("saves a dirty name by confirm button and Enter, but not blur", async () => {
        const user = userEvent.setup();
        renderPage();
        const input = screen.getByRole("textbox", { name: "Activity name" });
        await user.clear(input);
        await user.type(input, "Evening session");
        await user.tab();
        expect(save).not.toHaveBeenCalled();
        await user.click(screen.getByRole("button", { name: "Confirm name" }));
        expect(save).toHaveBeenLastCalledWith({ name: "Evening session" });
        await user.clear(input);
        await user.keyboard("{Enter}");
        expect(save).toHaveBeenLastCalledWith({ name: null });
    });
    it("keeps a failed name value available for retry", async () => {
        const user = userEvent.setup();
        save.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
        renderPage();
        const input = screen.getByRole("textbox", { name: "Activity name" });
        await user.clear(input);
        await user.type(input, "Retry me");
        await user.click(screen.getByRole("button", { name: "Confirm name" }));
        expect(input).toHaveValue("Retry me");
        expect(screen.getByRole("button", { name: "Confirm name" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Confirm name" }));
        expect(save).toHaveBeenCalledTimes(2);
    });
    it("shows the needs annotation badge for an incomplete activity", () => {
        renderPage();
        expect(screen.getByText("needs annotation")).toBeInTheDocument();
    });
});
