import { useState } from "react";
import { format, parseISO } from "date-fns";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { ProfileAvatar } from "@/components/profile-avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { dayKey } from "@/lib/format";
import { type ProfileChange, useProfile } from "@/lib/profile";
import { Pencil, Plus } from "@/theme/icons";

type Draft = Exclude<ProfileChange, { kind: "remove" }>;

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

function Editor({
	initial,
	onSave,
	close,
	pending,
	error,
}: {
	initial: Draft;
	onSave: (entry: Draft) => void;
	close: () => void;
	pending: boolean;
	error: boolean;
}) {
	const [draft, setDraft] = useState(initial);
	const title =
		draft.kind === "about"
			? "Edit about me"
			: draft.kind === "add"
				? "New update"
				: "Edit update";
	const text = draft.kind === "about" ? draft.about : draft.body;
	const valid =
		draft.kind === "about"
			? text !== (initial.kind === "about" ? initial.about : "")
			: !!(draft.date && text.trim());
	return (
		<Dialog
			open
			onOpenChange={(open) => {
				if (!open && !pending) close();
			}}
		>
			<DialogContent
				aria-describedby={undefined}
				showCloseButton={!pending}
				className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl"
			>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
				</DialogHeader>
				{draft.kind !== "about" && (
					<div className="flex items-center gap-3">
						<Label htmlFor="update-date">Date</Label>
						<div>
							<DatePicker
								id="update-date"
								value={draft.date}
								onChange={(date) => setDraft({ ...draft, date })}
								disabled={pending}
							/>
						</div>
					</div>
				)}
				<Tabs defaultValue="write" className="min-w-0">
					<TabsList>
						<TabsTrigger value="write">Write</TabsTrigger>
						<TabsTrigger value="preview">Preview</TabsTrigger>
					</TabsList>
					<TabsContent value="write">
						<Textarea
							aria-label="Markdown"
							disabled={pending}
							className="min-h-64 resize-y font-mono"
							placeholder={
								draft.kind === "about"
									? "Your goals, training background and usual availability…"
									: "What changed? Where are you training? How do you feel?"
							}
							value={text}
							onChange={(e) =>
								setDraft(
									draft.kind === "about"
										? { ...draft, about: e.target.value }
										: { ...draft, body: e.target.value },
								)
							}
						/>
					</TabsContent>
					<TabsContent
						value="preview"
						className="min-h-64 rounded-md border p-3"
					>
						<Content text={text} />
					</TabsContent>
				</Tabs>
				{error && (
					<p role="alert" className="text-destructive text-sm">
						Could not save your changes. Try again.
					</p>
				)}
				<DialogFooter>
					<Button variant="outline" disabled={pending} onClick={close}>
						Cancel
					</Button>
					<Button disabled={!valid || pending} onClick={() => onSave(draft)}>
						{pending ? "Saving…" : "Save"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

export default function Profile({
	user,
}: {
	user: { id: string; displayName: string; email?: string };
}) {
	const { query, change } = useProfile(user.id);
	const [editor, setEditor] = useState<Draft | null>(null);
	function edit(draft: Draft) {
		change.reset();
		setEditor(draft);
	}
	const about = query.data?.athlete_profiles[0]?.about ?? "";
	const updates = query.data?.athlete_updates ?? [];
	const name = user.displayName || user.email || "Profile";
	return (
		<main className="@container p-(--page-padding)">
			{!query.data ? (
				query.isError ? (
					<p role="alert">
						Could not load your profile.{" "}
						<Button variant="outline" onClick={() => void query.refetch()}>
							Retry
						</Button>
					</p>
				) : (
					<p role="status">Loading profile…</p>
				)
			) : (
				<div className="mx-auto grid max-w-6xl items-start gap-6 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
					<Card className="min-w-0 gap-5 p-5">
						<div className="flex items-center gap-4">
							<ProfileAvatar
								userId={user.id}
								className="size-20 shrink-0 rounded-xl bg-background p-3"
							/>
							<div className="min-w-0">
								<h1 className="break-words text-xl font-semibold">{name}</h1>
								{user.email && user.email !== name && (
									<p className="text-muted-foreground truncate text-sm">
										{user.email}
									</p>
								)}
							</div>
						</div>
						<section className="space-y-3 border-t pt-4">
							<div className="flex items-center justify-between">
								<h2 className="font-semibold">About me</h2>
								<Button
									size="icon"
									variant="ghost"
									className="size-8"
									aria-label="Edit about me"
									disabled={change.isPending}
									onClick={() => edit({ kind: "about", about })}
								>
									<Pencil />
								</Button>
							</div>
							{about.trim() ? (
								<Content text={about} />
							) : (
								<p className="text-sm text-muted-foreground">
									Tell your coach about your goals, training background and
									usual week.
								</p>
							)}
						</section>
					</Card>
					<Card className="min-w-0 gap-1 p-5">
						<div className="flex items-center justify-between gap-2 pb-3">
							<h2 className="font-semibold">Updates</h2>
							<Button
								size="sm"
								disabled={change.isPending}
								onClick={() =>
									edit({ kind: "add", date: dayKey(new Date()), body: "" })
								}
							>
								<Plus />
								New update
							</Button>
						</div>
						{updates.length === 0 && (
							<p className="text-sm text-muted-foreground">
								Add a dated note about your circumstances, access to terrain or
								how you’re feeling.
							</p>
						)}
						{updates.map((entry) => {
							const date = format(parseISO(entry.date), "d MMM yyyy");
							return (
								<article
									key={entry.id}
									className="space-y-2 border-t py-4 last:pb-0"
								>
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
											disabled={change.isPending}
											onClick={() =>
												edit({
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
												change.isPending &&
												change.variables.kind === "remove" &&
												change.variables.id === entry.id
											}
											onConfirm={() =>
												change.mutate(
													{ kind: "remove", id: entry.id },
													{
														onError: () =>
															toast.error("Could not delete the update"),
													},
												)
											}
										/>
									</div>
									<Content text={entry.body} />
								</article>
							);
						})}
					</Card>
				</div>
			)}
			{editor && (
				<Editor
					initial={editor}
					close={() => setEditor(null)}
					pending={change.isPending}
					error={change.isError}
					onSave={(draft) =>
						change.mutate(draft, { onSuccess: () => setEditor(null) })
					}
				/>
			)}
		</main>
	);
}
