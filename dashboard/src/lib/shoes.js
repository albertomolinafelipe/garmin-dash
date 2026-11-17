import { useMutation, useQuery, } from "@tanstack/react-query";
import { graphQLClient } from "@/graphql/client";
export const SHOE_SPORTS = ["running", "climbing", "skiing"];
// Which shoe group an activity category draws from, if any.
export function shoeSportFor(category) {
    if (category === "hiking")
        return "running";
    return SHOE_SPORTS.includes(category)
        ? category
        : null;
}
// Climbing shoes carry no distance, so their wear is tracked in hours.
export function wearsByDistance(sport) {
    return sport !== "climbing";
}
const SHOES = `
	query Shoes {
		shoes(order_by: { name: asc }) {
			id
			name
			image_url
			starting_km
			sport
			archived
			activities_aggregate {
				aggregate {
					count
					sum {
						distance_m
						duration_s
						elevation_gain_m
					}
				}
			}
		}
	}
`;
const INSERT_SHOE = `
	mutation InsertShoe($object: shoes_insert_input!) {
		insert_shoes_one(object: $object) {
			id
		}
	}
`;
const UPDATE_SHOE = `
	mutation UpdateShoe($id: bigint!, $set: shoes_set_input!) {
		update_shoes_by_pk(pk_columns: { id: $id }, _set: $set) {
			id
		}
	}
`;
const DELETE_SHOE = `
	mutation DeleteShoe($id: bigint!) {
		delete_shoes_by_pk(id: $id) {
			id
		}
	}
`;
export function useShoes() {
    return useQuery({
        queryKey: ["shoes"],
        queryFn: () => graphQLClient.request(SHOES),
    });
}
export function useInsertShoe() {
    return useMutation({
        mutationFn: (object) => graphQLClient.request(INSERT_SHOE, { object }),
    });
}
export function useUpdateShoe() {
    return useMutation({
        mutationFn: (variables) => graphQLClient.request(UPDATE_SHOE, variables),
    });
}
export function useDeleteShoe() {
    return useMutation({
        mutationFn: (id) => graphQLClient.request(DELETE_SHOE, { id }),
    });
}
// starting_km plus summed activity distance, in km.
export function lifetimeKm(shoe) {
    const start = Number(shoe.starting_km ?? 0);
    const summed = Number(shoe.activities_aggregate.aggregate?.sum?.distance_m ?? 0);
    return start + summed / 1000;
}
// Summed activity elevation gain, in metres.
export function lifetimeElevationM(shoe) {
    return Number(shoe.activities_aggregate.aggregate?.sum?.elevation_gain_m ?? 0);
}
// Summed activity duration, in hours. Climbing sessions carry no distance, so
// time is the only wear signal for those shoes.
export function lifetimeHours(shoe) {
    const summed = Number(shoe.activities_aggregate.aggregate?.sum?.duration_s ?? 0);
    return summed / 3600;
}
