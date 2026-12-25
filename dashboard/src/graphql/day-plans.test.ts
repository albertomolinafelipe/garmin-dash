import { GraphQLError } from "graphql";
import { ClientError } from "graphql-request";
import { expect, it, vi } from "vitest";
import { fetchDayPlans } from "./hooks";

const request = vi.hoisted(() => vi.fn());
vi.mock("./client", () => ({ graphQLClient: { request } }));

it("shows existing plans before migration 27 without hiding unrelated failures", async () => {
	const plan = { id: 1, date: "2026-12-24", sport: null, note: "Rest" };
	const error = new ClientError(
		{
			status: 200,
			headers: new Headers(),
			body: "",
			errors: [
				new GraphQLError("field 'source' not found in type: 'day_plans'"),
			],
		},
		{ query: "DayPlans" },
	);
	request
		.mockRejectedValueOnce(error)
		.mockResolvedValueOnce({ day_plans: [plan] });
	expect(await fetchDayPlans()).toEqual({
		day_plans: [
			{
				...plan,
				source: "athlete",
				effort: null,
				duration_min: null,
				distance_m: null,
				elevation_gain_m: null,
			},
		],
	});
	expect(request.mock.calls[1][0]).not.toContain("source");
	request.mockRejectedValueOnce(new Error("offline"));
	await expect(fetchDayPlans()).rejects.toThrow("offline");
	expect(request).toHaveBeenCalledTimes(3);
});
