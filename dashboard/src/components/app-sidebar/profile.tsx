import { format, parseISO } from "date-fns";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { dayKey } from "@/lib/format";
import { type ProfileChange, useProfile } from "@/lib/profile";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useCoachNotes } from "@/lib/coach-notes";
import { Flag, Pencil, Plus } from "@/theme/icons";

type UpdateDraft = Extract<ProfileChange, { kind: "add" | "edit" }>;

function Content({ text }: { text: string }) {
	return (
		<div className="space-y-3 overflow-x-auto text-sm leading-relaxed [overflow-wrap:anywhere] [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_code]:bg-muted [&_h1]:text-lg [&_h2]:text-base [&_li>ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:p-2 [&_pre]:bg-muted [&_td]:border [&_td]:px-2 [&_th]:border [&_th]:px-2 [&_ul]:list-disc [&_ul]:pl-5 [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold">
			<Markdown
				remarkPlugins={[remarkGfm]}
				skipHtml
				disallowedElements={["img"]}
			>
				{text}
			</Markdown>
		</div>
	);
}

function UpdateEditor({
	draft,
	setUpdate,
	save,
	pending,
}: {
	draft: UpdateDraft;
	setUpdate: (draft: UpdateDraft | null) => void;
	save: () => void;
	pending: boolean;
}) {
	return (
		<form
			className="space-y-3 py-3"
			aria-label={draft.kind === "add" ? "New update" : "Edit update"}
			onSubmit={(event) => {
				event.preventDefault();
				save();
			}}
		>
			<div className="w-fit">
				<Label className="sr-only" htmlFor="update-date">
					Date
				</Label>
				<DatePicker
					id="update-date"
					value={draft.date}
					onChange={(date) => setUpdate({ ...draft, date })}
					disabled={pending}
				/>
			</div>
			<Textarea
				aria-label="Update text"
				className="min-h-28 resize-y bg-background leading-relaxed"
				disabled={pending}
				value={draft.body}
				onChange={(event) => setUpdate({ ...draft, body: event.target.value })}
			/>
			<div className="flex justify-end gap-2">
				<Button
					type="button"
					size="sm"
					variant="ghost"
					disabled={pending}
					onClick={() => setUpdate(null)}
				>
					Cancel
				</Button>
				<Button
					size="sm"
					type="submit"
					disabled={pending || !draft.body.trim() || !draft.date}
				>
					Save
				</Button>
			</div>
		</form>
	);
}

export default function Profile({ userId }: { userId: string }) {
	return (
		<Tabs defaultValue="about" className="gap-5">
			<TabsList className="w-full" aria-label="Profile sections">
				<TabsTrigger value="about">About me</TabsTrigger>
				<TabsTrigger value="notes">Coach notes</TabsTrigger>
			</TabsList>
			<TabsContent
				value="about"
				forceMount
				className="data-[state=inactive]:hidden"
			>
				<ProfileEditor userId={userId} />
			</TabsContent>
			<TabsContent value="notes">
				<CoachNotes userId={userId} />
			</TabsContent>
		</Tabs>
	);
}

function CoachNotes({ userId }: { userId: string }) {
	const { query, flag } = useCoachNotes(userId);
	if (query.isError)
		return (
			<p role="alert">
				Could not load coach notes.{" "}
				<Button variant="outline" onClick={() => void query.refetch()}>
					Retry
				</Button>
			</p>
		);
	if (!query.data) return <p role="status">Loading coach notes…</p>;
	if (!query.data.length)
		return <p className="text-sm text-muted-foreground">No coach notes yet.</p>;
	return (
		<div className="space-y-6">
			{flag.isError && (
				<p role="alert" className="text-sm text-destructive">
					Could not update the flag. Check the note and try again.
				</p>
			)}
			{(["decision", "observation"] as const).map((type) => {
				const notes = query.data.filter((n) => n.type === type);
				if (!notes.length) return null;
				const heading = type === "decision" ? "Decisions" : "Observations";
				return (
					<section key={type} aria-label={heading}>
						<h3 className="font-semibold">{heading}</h3>
						{notes.map((note) => (
							<article
								key={note.id}
								className="space-y-2 border-b py-3 last:border-0"
							>
								<div className="flex items-start gap-2">
									<div className="min-w-0 flex-1">
										<h4 className="text-sm font-medium [overflow-wrap:anywhere]">
											{note.title}
										</h4>
										<time
											className="text-xs text-muted-foreground"
											dateTime={note.updated_at}
										>
											{format(parseISO(note.updated_at), "d MMM yyyy")}
										</time>
									</div>
									<Button
										variant="ghost"
										size="icon"
										className="size-7 text-muted-foreground aria-pressed:text-primary"
										aria-pressed={note.flagged}
										aria-label={`Flag for review: ${note.title}`}
										title={note.flagged ? "Remove flag" : "Flag for review"}
										disabled={flag.isPending}
										onClick={() => flag.mutate(note)}
									>
										<Flag fill={note.flagged ? "currentColor" : "none"} />
									</Button>
								</div>
								<Content text={note.body} />
							</article>
						))}
					</section>
				);
			})}
		</div>
	);
}

function ProfileEditor({ userId }: { userId: string }) {
	const [aboutDraft, setAbout] = useState<string | null>(null);
	const [update, setUpdate] = useState<UpdateDraft | null>(null);
	const { query, change } = useProfile(userId);
	if (!query.data)
		return query.isError ? (
			<p role="alert">
				Could not load your profile.{" "}
				<Button variant="outline" onClick={() => void query.refetch()}>
					Retry
				</Button>
			</p>
		) : (
			<p role="status">Loading profile…</p>
		);
	const about = query.data.athlete_profiles[0]?.about ?? "";
	const updates = query.data.athlete_updates;
	const pending = change.isPending;
	async function save(entry: ProfileChange) {
		try {
			await change.mutateAsync(entry);
			if (entry.kind === "about") setAbout(null);
			else if (entry.kind !== "remove") setUpdate(null);
		} catch {
			if (entry.kind === "remove") toast.error("Could not delete the update");
		}
	}
	const editor = update && (
		<UpdateEditor
			draft={update}
			pending={pending}
			setUpdate={(draft) => {
				change.reset();
				setUpdate(draft);
			}}
			save={() => void save(update)}
		/>
	);
	return (
		<div className="space-y-6">
			<section aria-label="About me" className="space-y-3">
				<div className="flex items-center justify-between">
					<Label htmlFor="profile-about" className="text-base font-semibold">
						About me
					</Label>
					<Button
						size="sm"
						disabled={pending || aboutDraft === null || aboutDraft === about}
						onClick={() =>
							void save({ kind: "about", about: aboutDraft ?? about })
						}
					>
						Save
					</Button>
				</div>
				<Textarea
					id="profile-about"
					className="min-h-44 max-h-[50dvh] resize-y bg-background leading-relaxed"
					disabled={pending}
					value={aboutDraft ?? about}
					onChange={(e) => setAbout(e.target.value)}
				/>
				{change.isError && change.variables.kind === "about" && (
					<p role="alert" className="text-sm text-destructive">
						Could not save your profile.
					</p>
				)}
			</section>
			<section aria-label="Updates" className="border-t pt-5">
				<div className="mb-2 flex items-center justify-between">
					<h2 className="font-semibold">Updates</h2>
					<Button
						size="sm"
						variant="outline"
						disabled={pending || !!update}
						onClick={() =>
							setUpdate({ kind: "add", date: dayKey(new Date()), body: "" })
						}
					>
						<Plus />
						New update
					</Button>
				</div>
				{change.isError &&
					(change.variables.kind === "add" ||
						change.variables.kind === "edit") && (
						<p role="alert" className="text-sm text-destructive">
							Could not save the update.
						</p>
					)}
				{update?.kind === "add" && editor}
				{updates.map((entry) => {
					const date = format(parseISO(entry.date), "d MMM yyyy");
					return (
						<article
							key={entry.id}
							className="space-y-2 border-b py-3 last:border-0"
						>
							{update?.kind === "edit" && update.id === entry.id ? (
								editor
							) : (
								<>
									<div className="flex items-center gap-1 text-muted-foreground">
										<time
											dateTime={entry.date}
											className="mr-auto text-sm font-medium"
										>
											{date}
										</time>
										<Button
											variant="ghost"
											size="icon"
											className="size-7"
											aria-label={`Edit update ${date}`}
											disabled={pending || !!update}
											onClick={() =>
												setUpdate({
													kind: "edit",
													id: entry.id,
													date: entry.date,
													body: entry.body,
												})
											}
										>
											<Pencil />
										</Button>
										<ConfirmDeleteButton
											label={`Delete update ${date}`}
											pending={
												pending &&
												change.variables.kind === "remove" &&
												change.variables.id === entry.id
											}
											onConfirm={() =>
												void save({ kind: "remove", id: entry.id })
											}
										/>
									</div>
									<Content text={entry.body} />
								</>
							)}
						</article>
					);
				})}
			</section>
		</div>
	);
}
