import { categoryColor, categoryIcon } from "@/lib/activity-types";
import { METRIC_META, raceIcon } from "@/lib/plans";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import {
	activityColors,
	applyTheme,
	palette,
	roles,
	roleToken,
	blockColors,
} from "@/theme/colors";
import { kanagawa } from "@/theme/kanagawa";
import { controls, glyphNames, glyphs } from "@/theme/icons";
import { Theme } from "./Theme";

vi.mock("@/graphql/hooks", () => ({
	useJournalKindsQuery: () => ({
		data: [{ label: "Travel", icon: "mdi:airplane", color: "#abcdef" }],
	}),
}));
vi.mock("@iconify/react", () => ({ Icon: () => null }));
afterEach(cleanup);

it("installs each interface alias with a valid target and lists every role", () => {
	const root = document.createElement("div");
	root.className = "dark";
	applyTheme(root);
	render(<Theme />);
	for (const [role, target] of Object.entries(roles)) {
		expect(root.style.getPropertyValue(`--${role}`)).toBe(`var(--${target})`);
		expect(root.style.getPropertyValue(`--${target}`)).not.toBe("");
		expect(screen.getByText(`--${role}`)).toBeInTheDocument();
	}
	expect(root.style.getPropertyValue("--dragonBlack1")).toBe(
		palette.dragonBlack1,
	);
});
it("shows the upstream palette, filters by hex and lists both icon registries and journal icons", async () => {
	const user = userEvent.setup();
	render(<Theme />);
	expect(screen.getByRole("tab", { name: "Colours" })).toHaveAttribute(
		"aria-selected",
		"true",
	);
	const reference = within(screen.getByRole("region", { name: "Kanagawa" }));
	const dashboard = within(screen.getByRole("region", { name: "Dashboard" }));
	expect(Object.keys(kanagawa)).toHaveLength(103);
	expect(reference.getAllByText(/^#[0-9a-f]{6}$/i)).toHaveLength(103);
	await user.type(screen.getByRole("searchbox"), palette[roleToken("race")].toLowerCase());
	expect(reference.getByText(roleToken("race"))).toBeInTheDocument();
	expect(dashboard.getByText("--race")).toBeInTheDocument();
	expect(reference.queryByText("dragonRed")).not.toBeInTheDocument();
	await user.click(screen.getByText("Icons"));
	expect(screen.getAllByText("lucide-react")).toHaveLength(
		Object.keys(controls).length,
	);
	expect(screen.getByText(glyphNames.race)).toBeInTheDocument();
	expect(screen.getByText("mdi:airplane")).toBeInTheDocument();
});

it("references the same semantic colours and icons as the dashboard", async () => {
	const user = userEvent.setup();
	render(<Theme />);
	expect(categoryColor).toBe(activityColors);
	expect(categoryIcon.running).toBe(glyphs.running);
	expect(METRIC_META.duration.icon).toBe(glyphs.duration);
	expect(METRIC_META.elevation.icon).toBe(glyphs.mountain);
	expect(raceIcon).toBe(glyphs.race);
	expect(new Set(Object.values(controls)).size).toBe(
		Object.keys(controls).length,
	);
	expect(roleToken("card")).toBe(roleToken("sidebar"));
	const column = within(screen.getByRole("region", { name: "Dashboard" }));
	expect(column.getByText("Base · inactive").parentElement).toHaveTextContent(
		blockColors.Base,
	);
	expect(column.getAllByText("running")[0].parentElement).toHaveTextContent(
		activityColors.running,
	);
	await user.click(screen.getByRole("tab", { name: "Icons" }));
	for (const name of Object.values(glyphNames))
		expect(screen.getByText(name)).toBeInTheDocument();
});
