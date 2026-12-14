import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ConfirmDeleteButton } from "./confirm-delete-button";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

const button = () => screen.getByRole("button");

describe("ConfirmDeleteButton", () => {
	it("arms on the first press and deletes on the second", () => {
		const onConfirm = vi.fn();
		render(<ConfirmDeleteButton label="Delete segment" onConfirm={onConfirm} />);
		fireEvent.click(button());
		expect(onConfirm).not.toHaveBeenCalled();
		expect(button()).toHaveAccessibleName("Confirm: delete segment");
		act(() => vi.advanceTimersByTime(500));
		fireEvent.click(button());
		expect(onConfirm).toHaveBeenCalledTimes(1);
		expect(button()).toHaveAccessibleName("Delete segment");
	});

	it("ignores a reflexive double-click", () => {
		const onConfirm = vi.fn();
		render(<ConfirmDeleteButton onConfirm={onConfirm} />);
		fireEvent.click(button());
		fireEvent.click(button());
		expect(onConfirm).not.toHaveBeenCalled();
	});

	it("disarms after a few seconds, on Escape and on blur", () => {
		const onConfirm = vi.fn();
		render(<ConfirmDeleteButton onConfirm={onConfirm} />);

		fireEvent.click(button());
		act(() => vi.advanceTimersByTime(3000));
		expect(button()).toHaveAccessibleName("Delete");

		fireEvent.click(button());
		fireEvent.keyDown(button(), { key: "Escape" });
		expect(button()).toHaveAccessibleName("Delete");

		fireEvent.click(button());
		fireEvent.blur(button());
		expect(button()).toHaveAccessibleName("Delete");
		expect(onConfirm).not.toHaveBeenCalled();
	});
});
