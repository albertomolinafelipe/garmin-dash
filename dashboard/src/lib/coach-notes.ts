import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { graphQLClient } from "@/graphql/client";

type CoachNote = {
	id: number;
	type: "decision" | "observation";
	title: string;
	body: string;
	updated_at: string;
	flagged: boolean;
};

const listNotes = /* GraphQL */ `
 query CoachNotes {
  coach_notes(order_by:[{flagged:desc},{updated_at:desc},{id:desc}]) {
   id type title body updated_at flagged
  }
 }
`;

// Don't flag text that the coach has since replaced.
const flagNote = /* GraphQL */ `
 mutation FlagCoachNote($id:bigint!, $updated:timestamptz!, $flagged:Boolean!) {
  update_coach_notes(where:{id:{_eq:$id},updated_at:{_eq:$updated}},_set:{flagged:$flagged}) {affected_rows}
 }
`;

export function useCoachNotes(userId: string) {
	const client = useQueryClient();
	const queryKey = ["coach-notes", userId];
	const query = useQuery({
		queryKey,
		queryFn: async () => {
			const data = await graphQLClient.request<{ coach_notes: CoachNote[] }>(
				listNotes,
			);
			return data.coach_notes;
		},
	});
	const flag = useMutation({
		mutationFn: async (note: CoachNote) => {
			const data = await graphQLClient.request<{
				update_coach_notes: { affected_rows: number };
			}>(flagNote, {
				id: note.id,
				updated: note.updated_at,
				flagged: !note.flagged,
			});
			if (data.update_coach_notes.affected_rows !== 1)
				throw new Error("Note changed");
		},
		onSettled: () => client.invalidateQueries({ queryKey }),
	});
	return { query, flag };
}
