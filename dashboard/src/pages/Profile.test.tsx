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
import Profile from "./Profile";

const request = vi.hoisted(() => vi.fn());
vi.mock("@/graphql/client", () => ({ graphQLClient: { request } }));
const athlete = {
	id: "a1",
	displayName: "Trail Runner",
	email: "trail@example.com",
};
const empty = { athlete_profiles: [], athlete_updates: [] };
function setup() {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	const page = (id: string) => (
		<QueryClientProvider client={client}>
			<Profile user={{ ...athlete, id }} key={id} />
		</QueryClientProvider>
	);
	const view = render(page(athlete.id));
	return {
		user: userEvent.setup(),
		switchTo: (id: string) => view.rerender(page(id)),
	};
}
afterEach(() => {
	cleanup();
	request.mockReset();
	vi.restoreAllMocks();
});

it("previews Markdown locally and saves only about text", async () => {
	request
		.mockResolvedValueOnce(empty)
		.mockResolvedValueOnce({ saved: { about: "**Uphill**" } })
		.mockResolvedValueOnce({
			...empty,
			athlete_profiles: [{ about: "**Uphill**" }],
		});
	const { user } = setup();
	await user.click(await screen.findByLabelText("Edit about me"));
	await user.type(screen.getByLabelText("Markdown"), "**Uphill**");
	await user.click(screen.getByRole("tab", { name: "Preview" }));
	expect(screen.getByText("Uphill").tagName).toBe("STRONG");
	expect(request).toHaveBeenCalledTimes(1);
	await user.click(screen.getByText("Save"));
	await waitFor(() =>
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
	);
	expect(request.mock.calls[1]).toEqual([
		expect.stringContaining("athlete_profiles_pkey"),
		{ about: "**Uphill**" },
	]);
	expect(screen.getByText("Uphill").tagName).toBe("STRONG");
});

it("uses local deterministic identicons and separates cached accounts", async () => {
	request
		.mockResolvedValueOnce({
			...empty,
			athlete_profiles: [{ about: "Private context" }],
		})
		.mockResolvedValue(empty);
	const { switchTo } = setup();
	await screen.findByText("Private context");
	const avatar = () => screen.getByRole("presentation").getAttribute("src");
	const first = avatar();
	expect(first).toMatch(/^data:image\/svg\+xml/);
	switchTo("a2");
	expect(screen.queryByText("Private context")).not.toBeInTheDocument();
	await screen.findByLabelText("Edit about me");
	expect(avatar()).not.toBe(first);
	switchTo("a1");
	expect(avatar()).toBe(first);
});

it("defaults new updates to today, rejects blank text and keeps failed drafts", async () => {
	request
		.mockResolvedValueOnce(empty)
		.mockRejectedValueOnce(new Error("offline"));
	const { user } = setup();
	await user.click(await screen.findByText("New update"));
	const editor = within(screen.getByRole("dialog"));
	await user.type(editor.getByLabelText("Markdown"), "  ");
	expect(editor.getByText("Save")).toBeDisabled();
	await user.type(editor.getByLabelText("Markdown"), "Trail access");
	await user.click(editor.getByText("Save"));
	expect(await editor.findByRole("alert")).toHaveTextContent("Could not save");
	expect(editor.getByLabelText("Markdown")).toHaveValue("  Trail access");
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
	const { user } = setup();
	const article = () => within(screen.getAllByRole("article")[1]);
	await screen.findByText(entry.body);
	await user.click(article().getByLabelText(/Edit update/));
	await user.type(screen.getByLabelText("Markdown"), " only");
	await user.click(screen.getByText("Save"));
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
