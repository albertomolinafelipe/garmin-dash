import { LayoutDashboard } from "lucide-react";
import { Link, useMatch } from "react-router-dom";

import {
	SidebarGroup,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { type IconComponent, iconifyIcon } from "@/lib/activity-types";

interface NavItem {
	to: string;
	label: string;
	icon: IconComponent;
}

// The app's top-level pages, in sidebar order. Adding a page is one entry here
// plus its route in App.tsx.
const NAV: NavItem[] = [
	{ to: "/analysis", label: "Analysis", icon: LayoutDashboard },
	{ to: "/calendar", label: "Calendar", icon: iconifyIcon("mdi:calendar-month") },
	{
		to: "/activities",
		label: "Activities",
		icon: iconifyIcon("mdi:format-list-bulleted"),
	},
	{ to: "/segments", label: "Segments", icon: iconifyIcon("mdi:map-marker-path") },
	{ to: "/settings", label: "Settings", icon: iconifyIcon("mdi:cog") },
];

function NavMainItem({ to, label, icon: Icon }: NavItem) {
	// Not `end`: an activity's page keeps Activities highlighted.
	const active = useMatch({ path: to, end: false }) != null;
	return (
		<SidebarMenuItem>
			<SidebarMenuButton asChild isActive={active} tooltip={label}>
				<Link to={to}>
					<Icon />
					<span>{label}</span>
				</Link>
			</SidebarMenuButton>
		</SidebarMenuItem>
	);
}

export function NavMain() {
	return (
		<SidebarGroup>
			<SidebarMenu>
				{NAV.map((item) => (
					<NavMainItem key={item.to} {...item} />
				))}
			</SidebarMenu>
		</SidebarGroup>
	);
}
