import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { nhost } from "@/auth";
import { AppShell } from "@/components/app-shell";
import { Activities } from "@/pages/Activities";
import { ActivityDetail } from "@/pages/ActivityDetail";
import { Calendar } from "@/pages/Calendar";
import { Planner } from "@/pages/Planner";
import { Analysis } from "@/pages/Analysis";
import { Segments } from "@/pages/Segments";
import { Shoes } from "@/pages/Shoes";
import { Settings } from "@/pages/Settings";
import { Theme } from "@/pages/Theme";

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

	if (!ready) return null;

	return (
		<AppShell authenticated={session !== null}>
			<Routes>
				<Route path="/" element={<Navigate to="/analysis" replace />} />
				<Route path="/analysis" element={<Analysis />} />
				<Route path="/calendar" element={<Calendar />} />
				<Route path="/planner" element={<Planner />} />
				<Route path="/activities" element={<Activities />} />
				<Route path="/activities/:id" element={<ActivityDetail />} />
				<Route path="/segments" element={<Segments />} />
				<Route path="/shoes" element={<Shoes />} />
				<Route path="/theme" element={<Theme />} />
				<Route path="/settings" element={<Settings />} />
				<Route path="*" element={<Navigate to="/analysis" replace />} />
			</Routes>
		</AppShell>
	);
}
