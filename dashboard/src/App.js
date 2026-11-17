import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { nhost } from "@/auth";
import { AppShell } from "@/components/app-shell";
import { Activities } from "@/pages/Activities";
import { ActivityDetail } from "@/pages/ActivityDetail";
import { Calendar } from "@/pages/Calendar";
import { Analysis } from "@/pages/Analysis";
import { Settings } from "@/pages/Settings";
import { queryClient } from "@/queryClient";
export default function App() {
    const [session, setSession] = useState(() => nhost.getUserSession());
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const unsubscribe = nhost.sessionStorage.onChange(setSession);
        nhost
            .refreshSession()
            .then(setSession)
            .catch(() => {
            nhost.clearSession();
            setSession(null);
        })
            .finally(() => setReady(true));
        return unsubscribe;
    }, []);
    async function signOut() {
        try {
            await nhost.auth.signOut({ refreshToken: session?.refreshToken });
        }
        finally {
            nhost.clearSession();
            queryClient.clear();
            setSession(null);
        }
    }
    if (!ready)
        return null;
    return (_jsx(AppShell, { authenticated: session !== null, onSignOut: signOut, children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/analysis", replace: true }) }), _jsx(Route, { path: "/analysis", element: _jsx(Analysis, {}) }), _jsx(Route, { path: "/calendar", element: _jsx(Calendar, {}) }), _jsx(Route, { path: "/activities", element: _jsx(Activities, {}) }), _jsx(Route, { path: "/activities/:id", element: _jsx(ActivityDetail, {}) }), _jsx(Route, { path: "/settings", element: _jsx(Settings, {}) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/analysis", replace: true }) })] }) }));
}
