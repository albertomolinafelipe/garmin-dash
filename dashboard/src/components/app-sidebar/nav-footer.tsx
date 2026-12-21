import { ChevronLeft, ChevronRight } from "@/theme/icons";

import { Button } from "@/components/ui/button";
import { SidebarGroup, useSidebar } from "@/components/ui/sidebar";

// Collapses the sidebar to icons and back (also Ctrl/⌘+B). Desktop only: on
// mobile the sidebar is a sheet, closed by tapping outside it.
export function NavFooter() {
	const { state, isMobile, toggleSidebar } = useSidebar();
	if (isMobile) return null;
	const collapsed = state === "collapsed";

	return (
		// Right under the last menu entry, set apart from it, with the chevron where
		// a menu item draws its icon.
		<SidebarGroup className="flex-row pt-4">
			<Button
				variant="ghost"
				size="icon"
				aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
				onClick={toggleSidebar}
				className="text-muted-foreground hover:text-foreground size-10 justify-start px-2.5 [&_svg]:size-5"
			>
				{collapsed ? <ChevronRight /> : <ChevronLeft />}
			</Button>
		</SidebarGroup>
	);
}
