import { type ReactNode, useState } from "react";

import { AppSidebar } from "@/components/app-sidebar/app-sidebar";
import { LoginDialog } from "@/components/login-dialog";
import { NhostLogo } from "@/components/nhost-logo";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

const SIDEBAR_OPEN_KEY = "sidebar-open";

// Expanded or collapsed to icons, remembered across reloads.
function usePersistedSidebarOpen(): [boolean, (open: boolean) => void] {
	const [open, setOpen] = useState(() => {
		try {
			return localStorage.getItem(SIDEBAR_OPEN_KEY) !== "false";
		} catch {
			return true;
		}
	});
	const update = (next: boolean) => {
		setOpen(next);
		try {
			localStorage.setItem(SIDEBAR_OPEN_KEY, String(next));
		} catch {
			// localStorage unavailable: the state just won't persist.
		}
	};
	return [open, update];
}

export function AppShell({
	children,
	userId,
}: {
	children: ReactNode;
	userId?: string;
}) {
	const [open, setOpen] = usePersistedSidebarOpen();
	return (
		<SidebarProvider open={open} onOpenChange={setOpen}>
			<AppSidebar key={userId} userId={userId} />
			<SidebarInset className="min-w-0">
				{/* Mobile only: the sidebar is a sheet there, opened from here. */}
				<header className="bg-sidebar text-sidebar-foreground border-sidebar-border flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
					<SidebarTrigger />
					<NhostLogo className="size-7" />
				</header>
				<div className="min-w-0 flex-1 overflow-auto">
					{userId ? children : null}
				</div>
			</SidebarInset>
			<LoginDialog open={!userId} onAuthenticated={() => undefined} />
		</SidebarProvider>
	);
}
