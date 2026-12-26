import { expect, vi, it } from "vitest";
import { addPhoto, listPhotos, loadPhoto, removePhoto } from "./week-photos";
const { request, uploadFiles, deleteFile, getFile } = vi.hoisted(() => ({
	request: vi.fn(),
	uploadFiles: vi.fn(),
	deleteFile: vi.fn(),
	getFile: vi.fn(),
}));
vi.mock("./client", () => ({ graphQLClient: { request } }));
vi.mock("@/auth", () => ({
	storageUrl: "https://local.storage.local.nhost.run/v1",
	nhost: { storage: { uploadFiles, deleteFile, getFile } },
}));
const file = new File(["photo"], "run.jpg", { type: "image/jpeg" });
const row = { week: "2026-03-02", slot: 2, file_id: "photo-id" };
it("stores a private file, reads it back via Storage and deletes it there", async () => {
	uploadFiles.mockResolvedValue({
		body: { processedFiles: [{ id: row.file_id }] },
	});
	await addPhoto("5", row.week, 2, file);
	expect(uploadFiles).toHaveBeenCalledWith({
		"bucket-id": "week-photos",
		"file[]": [file],
	});
	expect(request).toHaveBeenCalledWith(expect.any(String), {
		photo: { season_id: "5", ...row },
	});
	request.mockResolvedValueOnce({ week_photos: [row] });
	expect(await listPhotos("5")).toEqual([row]);
	getFile.mockResolvedValueOnce({ body: file });
	expect(await loadPhoto(row.file_id)).toBe(file);
	await removePhoto(row.file_id);
	expect(deleteFile).toHaveBeenCalledWith(row.file_id);
});
it("cleans up the uploaded object if another session took the slot", async () => {
	uploadFiles.mockResolvedValueOnce({
		body: { processedFiles: [{ id: "duplicate" }] },
	});
	request.mockRejectedValueOnce(new Error("slot taken"));
	await expect(addPhoto("5", row.week, 2, file)).rejects.toThrow("slot taken");
	expect(deleteFile).toHaveBeenCalledWith("duplicate");
});
