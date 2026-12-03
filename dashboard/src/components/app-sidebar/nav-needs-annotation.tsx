import { useMemo, useState } from "react";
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
import { iconifyIcon, needsAnnotation, typeLabel } from "@/lib/activity-types";
import { fmtDay } from "@/lib/format";
import { useActivities } from "@/lib/queries";

const Megaphone = iconifyIcon("mdi:bullhorn");
const ChevronDown = iconifyIcon("mdi:chevron-down");

function ActivityLink({
	id,
	label,
	day,
}: {
	id: string;
	label: string;
	day: string;
}) {
	const to = `/activities/${id}`;
	const active = useMatch(to) != null;
	return (
		<SidebarMenuSubItem>
			<SidebarMenuSubButton asChild isActive={active}>
				<Link to={to}>
					<span className="min-w-0 truncate">{label}</span>
					<span className="text-muted-foreground ml-auto shrink-0 text-xs">
						{day}
					</span>
				</Link>
			</SidebarMenuSubButton>
		</SidebarMenuSubItem>
	);
}

// Activities still missing their annotation, newest first. Hidden when there
// are none. Collapsed to icons, the list cannot show, so a dot marks that there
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

	if (incomplete.length === 0) return null;

	return (
		<SidebarGroup>
			<SidebarMenu>
				<Collapsible open={open} onOpenChange={setOpen} className="group/annotate">
					<SidebarMenuItem>
						<CollapsibleTrigger asChild>
							<SidebarMenuButton
								tooltip={`Needs annotation (${incomplete.length})`}
								onClick={(event) => {
									if (state !== "collapsed") return;
									// Radix skips its own toggle on a prevented click.
									event.preventDefault();
									setOpen(true);
									setSidebarOpen(true);
								}}
							>
								<Megaphone />
								<span>Needs annotation</span>
								<span className="bg-sidebar-accent text-sidebar-accent-foreground ml-auto rounded-full px-1.5 text-xs">
									{incomplete.length}
								</span>
								<ChevronDown className="transition-transform group-data-[state=open]/annotate:rotate-180" />
							</SidebarMenuButton>
						</CollapsibleTrigger>
						<span
							aria-hidden
							className="bg-primary pointer-events-none absolute top-1.5 right-1.5 hidden size-1.5 rounded-full group-data-[collapsible=icon]:block"
						/>
						<CollapsibleContent>
							<SidebarMenuSub>
								{incomplete.map((activity) => (
									<ActivityLink
										key={activity.id}
										id={String(activity.id)}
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
