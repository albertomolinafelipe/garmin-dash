import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import { NavFooter } from "@/components/app-sidebar/nav-footer";
import { NavMain } from "@/components/app-sidebar/nav-main";
import { NavNeedsAnnotation } from "@/components/app-sidebar/nav-needs-annotation";
import { NhostLogo } from "@/components/nhost-logo";
import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	useSidebar,
} from "@/components/ui/sidebar";

// Collapses to icons on desktop (the chevron in the footer, or Ctrl/⌘+B); on
// mobile it is a sheet opened from the header in AppShell.
export function AppSidebar({ authenticated }: { authenticated: boolean }) {
	const { pathname } = useLocation();
	const { setOpenMobile } = useSidebar();

	// Close the mobile sheet once a link has been followed.
	// biome-ignore lint/correctness/useExhaustiveDependencies: runs on navigation
	useEffect(() => setOpenMobile(false), [pathname, setOpenMobile]);

	return (
		<Sidebar collapsible="icon">
			<SidebarHeader>
				<Link
					to="/"
					aria-label="Home"
					className="flex h-20 items-end justify-center pb-3"
				>
					<NhostLogo className="size-14 shrink-0 transition-[width,height] duration-200 ease-linear group-data-[collapsible=icon]:size-10" />
				</Link>
			</SidebarHeader>
			<SidebarContent>
				<NavMain />
				{authenticated && <NavNeedsAnnotation />}
				<NavFooter />
			</SidebarContent>
		</Sidebar>
	);
}
