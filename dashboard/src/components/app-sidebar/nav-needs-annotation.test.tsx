import { renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useAnnotationFavicon } from "./nav-needs-annotation";

it("flashes red only while pending and restores the icon on unmount", () => {
	vi.useFakeTimers();
	const icon = document.createElement("link");
	icon.rel = "icon";
	icon.href = "/favicon.svg";
	document.head.append(icon);
	const original = icon.href;
	try {
		const { rerender, unmount } = renderHook(useAnnotationFavicon, {
			initialProps: true,
		});
		const first = icon.href;
		expect(first).toContain("favicon-pending.svg");
		vi.advanceTimersByTime(1000);
		expect(icon.href).toBe(original);
		vi.advanceTimersByTime(1000);
		expect(icon.href).toBe(first);
		rerender(false);
		vi.advanceTimersByTime(1000);
		expect(icon.href).toBe(original);
		rerender(true);
		unmount();
		expect(icon.href).toBe(original);
		expect(vi.getTimerCount()).toBe(0);
	} finally {
		icon.remove();
		vi.useRealTimers();
	}
});
