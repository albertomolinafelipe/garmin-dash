import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { dayKey } from "@/lib/format";
import { MonthMini } from "./month-mini";

vi.mock("@/components/calendar/use-calendar-data", () => ({
	useCalendarData: () => ({ activities: [], racesByDay: new Map() }),
	indexActivitiesByDay: () => new Map([[dayKey(new Date()), runs]]),
}));
vi.mock("@/components/calendar/day-activities-preview", () => ({}));

const runs = [{ activity_type: "running", subtype: "road" }];
afterEach(cleanup);
vi.mock("@iconify/react", () => ({
	Icon: ({ icon }: { icon: string }) => <svg data-icon={icon} />,
}));

it.each(["road", "treadmill", "trail", "mountain"])(
	"renders %s with a peak only for mountain runs",
	(subtype) => {
		runs[0].subtype = subtype;
		render(<MonthMini />);
		const day = screen.getByRole("button", { name: /Activities on/ });
		expect(day.querySelectorAll("circle")).toHaveLength(1);
		expect(day.querySelectorAll('[data-icon="tabler:mountain"]')).toHaveLength(
			subtype === "mountain" ? 1 : 0,
		);
	},
);
