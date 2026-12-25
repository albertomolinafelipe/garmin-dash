import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { NavFooter } from "@/components/app-sidebar/nav-footer";
import { NavMain } from "@/components/app-sidebar/nav-main";
import { NavNeedsAnnotation } from "@/components/app-sidebar/nav-needs-annotation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CoachIcon, ProfileIcon, X } from "@/theme/icons";
import { NhostLogo } from "@/components/nhost-logo";
import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	useSidebar,
} from "@/components/ui/sidebar";

const Profile = lazy(() => import("./profile"));

// Collapses to icons on desktop (the chevron in the footer, or Ctrl/⌘+B); on
// mobile it is a sheet opened from the header in AppShell.
export function AppSidebar({ userId }: { userId?: string }) {
	const { pathname } = useLocation();
	const { setOpenMobile, isMobile } = useSidebar();
	// Mount on first use, then keep the editor alive when the panel is collapsed.
	const [profileOpen, setProfileOpen] = useState<boolean | null>(null);

	// Close the mobile sheet once a link has been followed.
	// biome-ignore lint/correctness/useExhaustiveDependencies: runs on navigation
	useEffect(() => setOpenMobile(false), [pathname, setOpenMobile]);

	const profile = userId && profileOpen !== null && (
		<Sidebar
			collapsible="none"
			role="complementary"
			aria-label="Profile"
			hidden={!profileOpen}
			className={
				!profileOpen
					? "hidden"
					: isMobile
						? "w-full"
						: "sticky top-0 h-svh w-[min(26rem,38vw)] shrink-0 border-r"
			}
		>
			<Tabs defaultValue="about" className="min-h-0 flex-1 gap-0">
				<SidebarHeader className="flex-row items-center border-b px-5 py-3">
					<h2 className="mr-auto font-semibold">Profile</h2>
					<TabsList className="h-8 p-0.5" aria-label="Profile sections">
						<TabsTrigger
							value="about"
							className="h-7 w-8 px-0"
							aria-label="About me"
							title="About me"
						>
							<ProfileIcon />
						</TabsTrigger>
						<TabsTrigger
							value="notes"
							className="h-7 w-8 px-0"
							aria-label="Coach notes"
							title="Coach notes"
						>
							<CoachIcon fill="currentColor" />
						</TabsTrigger>
					</TabsList>
					<Button
						variant="ghost"
						size="icon"
						className="size-8"
						aria-label="Close profile"
						onClick={() => setProfileOpen(false)}
					>
						<X />
					</Button>
				</SidebarHeader>
				<SidebarContent className="p-5">
					<Suspense fallback={null}>
						<Profile userId={userId} />
					</Suspense>
				</SidebarContent>
			</Tabs>
		</Sidebar>
	);
	return (
		<>
			<Sidebar collapsible="icon">
				{isMobile && profileOpen ? (
					profile
				) : (
					<>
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
							<NavMain
								profileOpen={!!profileOpen}
								toggleProfile={
									userId ? () => setProfileOpen((open) => !open) : undefined
								}
							/>
							{userId && <NavNeedsAnnotation />}
							<NavFooter />
						</SidebarContent>
					</>
				)}
			</Sidebar>
			{!isMobile && profile}
		</>
	);
}
