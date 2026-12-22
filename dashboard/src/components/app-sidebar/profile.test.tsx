import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
	cleanup,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { dayKey } from "@/lib/format";
import { MemoryRouter } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
vi.mock("./nav-needs-annotation", () => ({ NavNeedsAnnotation: () => null }));

const request = vi.hoisted(() => vi.fn());
vi.mock("@/graphql/client", () => ({ graphQLClient: { request } }));
const empty = { athlete_profiles: [], athlete_updates: [] };
async function setup(expanded = true) {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	const page = (id: string) => (
		<QueryClientProvider client={client}>
			<MemoryRouter initialEntries={["/planner"]}>
				<SidebarProvider defaultOpen={expanded}>
					<AppSidebar key={id} userId={id} />
				</SidebarProvider>
			</MemoryRouter>
		</QueryClientProvider>
	);
	const view = render(page("a1"));
	const user = userEvent.setup();
	const open = async () => {
		await user.click(screen.getByRole("button", { name: "Profile" }));
		await screen.findByLabelText(
			"About me",
			{ selector: "textarea" },
			{ timeout: 5000 },
		);
	};
	await open();
	return {
		user,
		open,
		switchTo: (id: string) => view.rerender(page(id)),
	};
}
afterEach(() => {
	cleanup();
	request.mockReset();
	vi.restoreAllMocks();
});

it("opens beside the sidebar and saves Markdown directly without navigating", async () => {
	request
		.mockResolvedValueOnce(empty)
		.mockResolvedValueOnce({ saved: { about: "**Uphill**" } })
		.mockResolvedValue({
			...empty,
			athlete_profiles: [{ about: "**Uphill**" }],
		});
	const { user } = await setup();
	expect(screen.getByRole("complementary", { name: "Profile" })).toBeVisible();
	expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	expect(screen.queryByRole("tab")).not.toBeInTheDocument();
	const about = within(screen.getByRole("region", { name: "About me" }));
	expect(about.getByText("Save")).toBeDisabled();
	await user.type(about.getByRole("textbox"), "**Uphill**");
	expect(request).toHaveBeenCalledTimes(1);
	await user.click(about.getByText("Save"));
	await waitFor(() => expect(request).toHaveBeenCalledTimes(3));
	expect(request.mock.calls[1]).toEqual([
		expect.stringContaining("athlete_profiles_pkey"),
		{ about: "**Uphill**" },
	]);
	expect(about.getByRole("textbox")).toHaveValue("**Uphill**");
	await user.click(screen.getByRole("button", { name: "Profile" }));
	expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
	expect(screen.getByRole("link", { name: "Planner" })).toHaveAttribute(
		"data-active",
		"true",
	);
});

it("keeps unsaved text when dismissed, but isolates it between accounts", async () => {
	request.mockResolvedValue(empty);
	const { user, open, switchTo } = await setup(false);
	expect(screen.getByRole("button", { name: "Profile" })).toHaveAttribute(
		"aria-expanded",
		"true",
	);
	await user.type(screen.getByRole("textbox"), "Private context");
	await user.click(screen.getByRole("button", { name: "Close profile" }));
	await open();
	expect(screen.getByRole("textbox")).toHaveValue("Private context");
	switchTo("a2");
	await open();
	expect(screen.getByRole("textbox")).toHaveValue("");
});

it("defaults new updates to today, rejects blank text and keeps failed drafts", async () => {
	request
		.mockResolvedValueOnce(empty)
		.mockRejectedValueOnce(new Error("offline"));
	const { user } = await setup();
	await user.click(await screen.findByText("New update"));
	const editor = within(screen.getByRole("region", { name: "Updates" }));
	await user.type(editor.getByLabelText("Update text"), "  ");
	expect(editor.getByText("Save")).toBeDisabled();
	await user.type(editor.getByLabelText("Update text"), "Trail access");
	await user.click(editor.getByText("Save"));
	expect(await editor.findByRole("alert")).toHaveTextContent("Could not save");
	expect(editor.getByLabelText("Update text")).toHaveValue("  Trail access");
	expect(request.mock.calls[1]).toEqual([
		expect.stringContaining("insert_athlete_updates_one"),
		{ date: dayKey(new Date()), body: "  Trail access" },
	]);
});

it("edits and confirms deletion by id without affecting another note that day", async () => {
	const entry = { id: 8, date: "2026-12-20", body: "Mountain weekend" };
	const other = { ...entry, id: 9, body: "Easy days" };
	const feed = { ...empty, athlete_updates: [other, entry] };
	request
		.mockResolvedValueOnce(feed)
		.mockResolvedValueOnce({ saved: { id: 8 } })
		.mockResolvedValueOnce({
			...feed,
			athlete_updates: [other, { ...entry, body: "Mountain weekend only" }],
		})
		.mockResolvedValueOnce({ saved: { id: 8 } })
		.mockResolvedValueOnce({ ...feed, athlete_updates: [other] });
	const { user } = await setup();
	const article = () => within(screen.getAllByRole("article")[1]);
	await screen.findByText(entry.body);
	await user.click(article().getByLabelText(/Edit update/));
	await user.type(screen.getByLabelText("Update text"), " only");
	await user.click(article().getByText("Save"));
	await screen.findByText("Mountain weekend only");
	expect(request.mock.calls[1]).toEqual([
		expect.stringContaining("update_athlete_updates_by_pk"),
		{ ...entry, body: "Mountain weekend only" },
	]);
	const remove = article().getByLabelText(/Delete update/);
	await user.click(remove);
	expect(request).toHaveBeenCalledTimes(3);
	const later = performance.now() + 500;
	vi.spyOn(performance, "now").mockReturnValue(later);
	await user.click(remove);
	await waitFor(() => expect(screen.getAllByRole("article")).toHaveLength(1));
	expect(request.mock.calls[3]).toEqual([
		expect.stringContaining("delete_athlete_updates_by_pk"),
		{ id: 8 },
	]);
	expect(screen.getByText("Easy days")).toBeInTheDocument();
});
