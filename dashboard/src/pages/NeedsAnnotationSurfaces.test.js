import { jsx as _jsx } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
const fixtures = [
    {
        id: "1",
        name: "Grandfathered run",
        activity_type: "running",
        subtype: null,
        start_time: "2026-07-12T08:00:00Z",
        duration_s: 1800,
        distance_m: 5000,
        elevation_gain_m: 50,
        start_lat: null,
        start_lng: null,
        feeling: null,
        effort: null,
        caffeine: null,
        focus: null,
        shoe_id: null,
    },
    {
        id: "2",
        name: "Unfocused climb",
        activity_type: "bouldering",
        subtype: "boulder",
        start_time: "2026-07-20T08:00:00Z",
        duration_s: 3600,
        distance_m: null,
        elevation_gain_m: null,
        start_lat: null,
        start_lng: null,
        feeling: 4,
        effort: 3,
        caffeine: null,
        focus: null,
        shoe_id: null,
    },
    {
        id: "3",
        name: "Complete run",
        activity_type: "running",
        subtype: "road",
        start_time: "2026-07-21T08:00:00Z",
        duration_s: 2400,
        distance_m: 7000,
        elevation_gain_m: 80,
        start_lat: null,
        start_lng: null,
        feeling: 5,
        effort: 4,
        caffeine: "no",
        focus: null,
        shoe_id: null,
    },
];
vi.mock("@/lib/queries", async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useActivities: () => ({
            data: { activities: fixtures },
            isPending: false,
        }),
        useSleep: () => ({ data: { sleep: [] }, isPending: false }),
    };
});
import { AppShell } from "@/components/app-shell";
import { needsAnnotation } from "@/lib/activity-types";
import { Activities } from "./Activities";
afterEach(cleanup);
describe("needs-annotation surfaces", () => {
    it("renders list badges from the shared completeness helper", () => {
        render(_jsx(QueryClientProvider, { client: new QueryClient(), children: _jsx(MemoryRouter, { children: _jsx(Activities, {}) }) }));
        const expected = fixtures.filter(needsAnnotation);
        expect(expected.map((activity) => activity.id)).toEqual(["2"]);
        expect(screen.getAllByText("Needs annotation")).toHaveLength(expected.length);
        expect(screen.getByText("Needs annotation")).toBeVisible();
    });
    it("lists the same incomplete fixtures in the sidebar", () => {
        render(_jsx(QueryClientProvider, { client: new QueryClient(), children: _jsx(MemoryRouter, { children: _jsx(AppShell, { authenticated: true, onSignOut: () => { }, children: _jsx("div", {}) }) }) }));
        const expected = fixtures.filter(needsAnnotation);
        expect(screen.getByText("Needs annotation")).toBeInTheDocument();
        expect(screen.getByText(String(expected.length))).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /Unfocused climb/ })).toHaveAttribute("href", "/activities/2");
        expect(screen.queryByRole("link", { name: /Grandfathered run/ })).not.toBeInTheDocument();
        expect(screen.queryByRole("link", { name: /Complete run/ })).not.toBeInTheDocument();
    });
});
