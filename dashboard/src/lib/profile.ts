import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { graphQLClient } from "@/graphql/client";

export type ProfileUpdate = { id: number; date: string; body: string };
export type ProfileChange =
	| { kind: "about"; about: string }
	| { kind: "add"; date: string; body: string }
	| ({ kind: "edit" } & ProfileUpdate)
	| { kind: "remove"; id: number };

// Hasura filters reads and presets user_id on insert from the authenticated session.
const profileQuery = /* GraphQL */ `
 query AthleteProfile {
   athlete_profiles(limit: 1) { about }
   athlete_updates(order_by: [{date: desc}, {id: desc}]) { id date body }
 }
`;
const saveAbout = /* GraphQL */ `
 mutation SaveAbout($about: String!) {
   saved: insert_athlete_profiles_one(object:{about:$about}, on_conflict:{constraint:athlete_profiles_pkey,update_columns:[about]}) { about }
 }
`;
const addUpdate = /* GraphQL */ `
 mutation AddUpdate($date: date!, $body: String!) {
   saved: insert_athlete_updates_one(object:{date:$date,body:$body}) { id }
 }
`;
const editUpdate = /* GraphQL */ `
 mutation EditUpdate($id: bigint!, $date: date!, $body: String!) {
   saved: update_athlete_updates_by_pk(pk_columns:{id:$id},_set:{date:$date,body:$body}) { id }
 }
`;
const removeUpdate = /* GraphQL */ `
 mutation RemoveUpdate($id: bigint!) {
   saved: delete_athlete_updates_by_pk(id:$id) { id }
 }
`;
const documents = {
	about: saveAbout,
	add: addUpdate,
	edit: editUpdate,
	remove: removeUpdate,
};

export function useProfile(userId: string) {
	const client = useQueryClient();
	const queryKey = ["athlete-profile", userId];
	const query = useQuery({
		queryKey,
		queryFn: () =>
			graphQLClient.request<{
				athlete_profiles: { about: string }[];
				athlete_updates: ProfileUpdate[];
			}>(profileQuery),
	});
	const change = useMutation({
		mutationFn: async ({ kind, ...variables }: ProfileChange) => {
			const result = await graphQLClient.request<{ saved: unknown }>(
				documents[kind],
				variables,
			);
			if (!result.saved) throw new Error("No profile record changed");
		},
		onSuccess: () => client.invalidateQueries({ queryKey }),
	});
	return { query, change };
}
