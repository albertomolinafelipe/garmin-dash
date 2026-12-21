import { glyphs } from "@/theme/icons";
import { useEffect, useMemo, useState } from "react";
import { Link, useMatch } from "react-router-dom";

import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	SidebarGroup,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { indexWeekNotes, type WeekNote } from "@/components/calendar/model";
import { useWeekNotesQuery } from "@/graphql/hooks";
import { needsAnnotation, typeLabel } from "@/lib/activity-types";
import { fmtDay } from "@/lib/format";
import { useActivities } from "@/lib/queries";
import {
	weekLabel,
	weekNoteHref,
	weeksMissingNote,
} from "@/lib/week-notes";

const Megaphone = glyphs.bullhorn;
const ChevronDown = glyphs.chevronDown;

function AnnotateLink({
	to,
	label,
	day,
}: {
	to: string;
	label: string;
	day?: string;
}) {
	const active = useMatch(to) != null;
	return (
		<SidebarMenuSubItem>
			<SidebarMenuSubButton asChild isActive={active}>
				<Link to={to}>
					<span className="min-w-0 truncate">{label}</span>
					{day ? (
						<span className="text-muted-foreground ml-auto shrink-0 text-xs">
							{day}
						</span>
					) : null}
				</Link>
			</SidebarMenuSubButton>
		</SidebarMenuSubItem>
	);
}

// Weeks missing their note (see lib/week-notes), then activities still missing
// their annotation, each newest first. Hidden when there are none. Collapsed to icons, the list cannot show, so a dot marks that there
// is something to do and clicking expands the sidebar onto the open list.
export function NavNeedsAnnotation() {
	const { data } = useActivities();
	const { state, setOpen: setSidebarOpen } = useSidebar();
	const [open, setOpen] = useState(true);
	const incomplete = useMemo(
		() =>
			(data?.activities ?? [])
				.filter(needsAnnotation)
				.sort((a, b) => (b.start_time ?? "").localeCompare(a.start_time ?? "")),
		[data?.activities],
	);
	const { data: weekNotes } = useWeekNotesQuery();
	const missingWeeks = useMemo(
		() =>
			weekNotes
				? weeksMissingNote(indexWeekNotes(weekNotes as WeekNote[]))
				: [],
		[weekNotes],
	);
	const count = incomplete.length + missingWeeks.length;
	useAnnotationFavicon(count > 0);

	if (count === 0) return null;

	return (
		<SidebarGroup>
			<SidebarMenu>
				<Collapsible open={open} onOpenChange={setOpen} className="group/annotate">
					<SidebarMenuItem>
						<CollapsibleTrigger asChild>
							<SidebarMenuButton
								tooltip={`Needs annotation (${count})`}
								onClick={(event) => {
									if (state !== "collapsed") return;
									// Radix skips its own toggle on a prevented click.
									event.preventDefault();
									setOpen(true);
									setSidebarOpen(true);
								}}
							>
								<Megaphone />
								<span className="min-w-0 truncate">To annotate</span>
								<span className="bg-sidebar-accent text-sidebar-accent-foreground ml-auto shrink-0 rounded-full px-1.5 text-xs">
									{count}
								</span>
								<ChevronDown className="shrink-0 transition-transform group-data-[state=open]/annotate:rotate-180" />
							</SidebarMenuButton>
						</CollapsibleTrigger>
						<span
							aria-hidden
							className="bg-primary pointer-events-none absolute top-1.5 right-1.5 hidden size-1.5 rounded-full group-data-[collapsible=icon]:block"
						/>
						<CollapsibleContent>
							<SidebarMenuSub>
								{missingWeeks.map((week) => (
									<AnnotateLink
										key={week}
										to={weekNoteHref(week)}
										label={weekLabel(week)}
									/>
								))}
								{incomplete.map((activity) => (
									<AnnotateLink
										key={activity.id}
										to={`/activities/${activity.id}`}
										label={
											activity.name ??
											typeLabel(activity.activity_type, activity.subtype)
										}
										day={fmtDay(activity.start_time)}
									/>
								))}
							</SidebarMenuSub>
						</CollapsibleContent>
					</SidebarMenuItem>
				</Collapsible>
			</SidebarMenu>
		</SidebarGroup>
	);
}

export function useAnnotationFavicon(pending: boolean) {
	useEffect(() => {
		if (!pending) return;
		const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
		if (!icon) return;
		const original = icon.getAttribute("href");
		if (!original) return;

		const pendingIcon = "/favicon-pending.svg";
		icon.href = pendingIcon;
		const timer = window.setInterval(() => {
			icon.href = icon.getAttribute("href") === pendingIcon ? original : pendingIcon;
		}, 1000);
		return () => {
			window.clearInterval(timer);
			icon.href = original;
		};
	}, [pending]);
}
