import { describe, expect, it } from "vitest";

import { weekNoteHref, weeksMissingNote } from "./week-notes";

// Cutoff 2026-11-30 is the Monday of 2026-W49.
describe("week notes", () => {
	it("lists weeks from the cutoff through the current one without a note, newest first", () => {
		const today = new Date(2026, 11, 16); // 2026-W51
		const notes = new Map([["2026-W50", "build"]]);
		expect(weeksMissingNote(notes, today)).toEqual(["2026-W51", "2026-W49"]);
	});

	it("asks from the cutoff Monday, not before", () => {
		expect(weeksMissingNote(new Map(), new Date(2026, 10, 29))).toEqual([]);
		expect(weeksMissingNote(new Map(), new Date(2026, 10, 30))).toEqual([
			"2026-W49",
		]);
	});

	it("links to the month of the week's Monday", () => {
		expect(weekNoteHref("2026-W53")).toBe("/calendar?month=2026-12&note=2026-W53");
	});
});
