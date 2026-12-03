import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { nhost } from "@/auth";
import { AppShell } from "@/components/app-shell";
import { Activities } from "@/pages/Activities";
import { ActivityDetail } from "@/pages/ActivityDetail";
import { Calendar } from "@/pages/Calendar";
import { Analysis } from "@/pages/Analysis";
import { Segments } from "@/pages/Segments";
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
		} finally {
			nhost.clearSession();
			queryClient.clear();
			setSession(null);
		}
	}

	if (!ready) return null;

	return (
		<AppShell authenticated={session !== null} onSignOut={signOut}>
			<Routes>
				<Route path="/" element={<Navigate to="/analysis" replace />} />
				<Route path="/analysis" element={<Analysis />} />
				<Route path="/calendar" element={<Calendar />} />
				<Route path="/activities" element={<Activities />} />
				<Route path="/activities/:id" element={<ActivityDetail />} />
				<Route path="/segments" element={<Segments />} />
				<Route path="/settings" element={<Settings />} />
				<Route path="*" element={<Navigate to="/analysis" replace />} />
			</Routes>
		</AppShell>
	);
}
