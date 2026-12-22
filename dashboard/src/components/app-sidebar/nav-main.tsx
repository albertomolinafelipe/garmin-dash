import { ProfileAvatar } from "@/components/profile-avatar";
import {
	CalendarDays,
	Search,
	SegmentsIcon,
	ShoesIcon,
	SettingsIcon,
	Palette,
	LayoutDashboard,
	PanelsTopLeft,
} from "@/theme/icons";
import { Link, useMatch } from "react-router-dom";

import {
	SidebarGroup,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { type IconComponent } from "@/lib/activity-types";

interface NavItem {
	to: string;
	label: string;
	icon: IconComponent;
}

// The app's top-level pages, in sidebar order. Adding a page is one entry here
// plus its route in App.tsx.
const NAV: NavItem[] = [
	{ to: "/analysis", label: "Analysis", icon: LayoutDashboard },
	{ to: "/calendar", label: "Calendar", icon: CalendarDays },
	{ to: "/planner", label: "Planner", icon: PanelsTopLeft },
	{ to: "/activities", label: "Activities", icon: Search },
	{
		to: "/segments",
		label: "Segments",
		icon: SegmentsIcon,
	},
	{
		to: "/shoes",
		label: "Shoes",
		icon: ShoesIcon,
	},
	{ to: "/theme", label: "Theme", icon: Palette },
	{ to: "/settings", label: "Settings", icon: SettingsIcon },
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

export function NavMain({ userId }: { userId?: string }) {
	return (
		<SidebarGroup>
			<SidebarMenu>
				{NAV.map((item) => (
					<NavMainItem key={item.to} {...item} />
				))}
				{userId && (
					<NavMainItem
						to="/profile"
						label="Profile"
						icon={() => (
							<ProfileAvatar
								userId={userId}
								className="size-5 shrink-0 rounded-sm bg-background p-0.5"
							/>
						)}
					/>
				)}
			</SidebarMenu>
		</SidebarGroup>
	);
}
