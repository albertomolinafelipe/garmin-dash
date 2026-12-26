import { nhost, storageUrl } from "@/auth";
import { graphQLClient } from "./client";

export type WeekPhoto = { week: string; slot: number; file_id: string };
export const photoTypes = [
	"image/jpeg",
	"image/webp",
	"image/png",
	"image/avif",
];
export const slots = [1, 2, 3];
export function photoOwner() {
	return nhost.getUserSession()?.user?.id;
}

export async function listPhotos(season: string) {
	if (!storageUrl) throw new Error("VITE_NHOST_STORAGE_URL is not configured");
	const result = await graphQLClient.request<{ week_photos: WeekPhoto[] }>(
		`query WeekPhotos($season: bigint!) {
 week_photos(where:{season_id:{_eq:$season}}, order_by:[{week:asc},{slot:asc}]) { week slot file_id }
 }`,
		{ season },
	);
	return result.week_photos;
}
export async function loadPhoto(id: string) {
	return (await nhost.storage.getFile(id)).body;
}
export async function removePhoto(id: string) {
	await nhost.storage.deleteFile(id);
}
export async function addPhoto(
	season: string,
	week: string,
	slot: number,
	file: File,
) {
	if (!storageUrl || !photoTypes.includes(file.type) || file.size > 10485760)
		throw new Error("Choose a JPEG, PNG, WebP or AVIF up to 10 MiB.");
	const result = await nhost.storage.uploadFiles({
		"bucket-id": "week-photos",
		"file[]": [file],
	});
	const id = result.body.processedFiles[0].id;
	try {
		await graphQLClient.request(
			`mutation AddWeekPhoto($photo:week_photos_insert_input!){
 insert_week_photos_one(object:$photo){file_id}
 }`,
			{ photo: { season_id: season, week, slot, file_id: id } },
		);
	} catch (error) {
		// A concurrent upload can win the same slot. Never leave a duplicate behind.
		await removePhoto(id);
		throw error;
	}
}
