import { glyphs, Palette, LayoutDashboard, PanelsTopLeft } from "@/theme/icons";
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

const SportShoe = glyphs.shoes;

// The app's top-level pages, in sidebar order. Adding a page is one entry here
// plus its route in App.tsx.
const NAV: NavItem[] = [
	{ to: "/analysis", label: "Analysis", icon: LayoutDashboard },
	{ to: "/calendar", label: "Calendar", icon: glyphs.calendarPage },
	{ to: "/planner", label: "Planner", icon: PanelsTopLeft },
	{ to: "/activities", label: "Activities", icon: glyphs.activitiesPage },
	{
		to: "/segments",
		label: "Segments",
		icon: glyphs.segments,
	},
	{
		to: "/shoes",
		label: "Shoes",
		icon: (props) => <SportShoe {...props} className="-scale-x-100" />,
	},
	{ to: "/theme", label: "Theme", icon: Palette },
	{ to: "/settings", label: "Settings", icon: glyphs.settings },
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
