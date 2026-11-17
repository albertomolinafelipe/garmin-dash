import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { LayoutDashboard } from "lucide-react";
import { useMemo } from "react";
import { iconifyIcon } from "@/lib/activity-types";
const CalendarDays = iconifyIcon("mdi:calendar-month");
const Activity = iconifyIcon("mdi:format-list-bulleted");
const Settings = iconifyIcon("mdi:cog");
const Megaphone = iconifyIcon("mdi:bullhorn");
const ChevronDown = iconifyIcon("mdi:chevron-down");
const LogIn = iconifyIcon("mdi:login");
const LogOut = iconifyIcon("mdi:logout");
import { NavLink } from "react-router-dom";
import { LoginDialog } from "@/components/login-dialog";
import { NhostLogo } from "@/components/nhost-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger, } from "@/components/ui/collapsible";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarTrigger, useSidebar, } from "@/components/ui/sidebar";
import { needsAnnotation, typeLabel } from "@/lib/activity-types";
import { fmtDay } from "@/lib/format";
import { useActivities } from "@/lib/queries";
const NAV = [
    { to: "/analysis", label: "Analysis", icon: LayoutDashboard },
    { to: "/calendar", label: "Calendar", icon: CalendarDays },
    { to: "/activities", label: "Activities", icon: Activity },
    { to: "/settings", label: "Settings", icon: Settings },
];
function NeedsAnnotationGroup({ onNavigate }) {
    const { data } = useActivities();
    const incomplete = useMemo(() => (data?.activities ?? [])
        .filter(needsAnnotation)
        .sort((a, b) => (b.start_time ?? "").localeCompare(a.start_time ?? "")), [data?.activities]);
    if (incomplete.length === 0)
        return null;
    return (_jsx(SidebarGroup, { children: _jsx(SidebarMenu, { children: _jsx(Collapsible, { defaultOpen: true, className: "group/annotate", children: _jsxs(SidebarMenuItem, { children: [_jsx(CollapsibleTrigger, { asChild: true, children: _jsxs(SidebarMenuButton, { children: [_jsx(Megaphone, { className: "size-4" }), "Needs annotation", _jsx("span", { className: "bg-sidebar-accent text-sidebar-accent-foreground ml-auto rounded-full px-1.5 text-xs", children: incomplete.length }), _jsx(ChevronDown, { className: "size-4 transition-transform group-data-[state=open]/annotate:rotate-180" })] }) }), _jsx(CollapsibleContent, { children: _jsx(SidebarMenuSub, { children: incomplete.map((activity) => (_jsx(SidebarMenuSubItem, { children: _jsx(NavLink, { to: `/activities/${activity.id}`, onClick: onNavigate, children: ({ isActive }) => (_jsx(SidebarMenuSubButton, { asChild: true, isActive: isActive, children: _jsxs("span", { children: [_jsx("span", { className: "min-w-0 truncate", children: activity.name ??
                                                            typeLabel(activity.activity_type, activity.subtype) }), _jsx("span", { className: "text-muted-foreground ml-auto shrink-0 text-xs", children: fmtDay(activity.start_time) })] }) })) }) }, activity.id))) }) })] }) }) }) }));
}
function AppSidebar({ authenticated, onSignOut, }) {
    const { setOpenMobile } = useSidebar();
    return (_jsxs(Sidebar, { children: [_jsx(SidebarHeader, { children: _jsxs("div", { className: "flex flex-col items-center gap-2 px-4 py-4", children: [_jsx(NhostLogo, { className: "size-16" }), _jsx("span", { className: "font-semibold", children: "garmin-nhost" })] }) }), _jsxs(SidebarContent, { children: [_jsx(SidebarGroup, { children: _jsx(SidebarMenu, { children: NAV.map(({ to, label, icon: Icon }) => (_jsx(SidebarMenuItem, { children: _jsx(NavLink, { to: to, onClick: () => setOpenMobile(false), children: ({ isActive }) => (_jsx(SidebarMenuButton, { asChild: true, isActive: isActive, children: _jsxs("span", { children: [_jsx(Icon, { className: "size-4" }), label] }) })) }) }, to))) }) }), authenticated ? (_jsx(NeedsAnnotationGroup, { onNavigate: () => setOpenMobile(false) })) : null] }), _jsxs(SidebarFooter, { children: [_jsx(ThemeToggle, {}), authenticated ? (_jsxs(Button, { variant: "ghost", className: "w-full justify-start", onClick: onSignOut, children: [_jsx(LogOut, { className: "size-4" }), "Sign out"] })) : (_jsxs("div", { className: "text-muted-foreground px-2 text-sm", children: [_jsx(LogIn, { className: "mr-2 inline size-4" }), " Sign in required"] }))] })] }));
}
export function AppShell({ children, authenticated, onSignOut, }) {
    return (_jsxs(SidebarProvider, { children: [_jsx(AppSidebar, { authenticated: authenticated, onSignOut: onSignOut }), _jsxs(SidebarInset, { children: [_jsxs("header", { className: "bg-sidebar text-sidebar-foreground border-sidebar-border flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden", children: [_jsx(SidebarTrigger, {}), _jsx(NhostLogo, { className: "size-7" }), _jsx("span", { className: "font-semibold", children: "garmin-nhost" })] }), _jsx("div", { className: "min-w-0 flex-1 overflow-auto", children: authenticated ? children : null })] }), _jsx(LoginDialog, { open: !authenticated, onAuthenticated: () => undefined })] }));
}
