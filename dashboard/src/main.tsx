import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

import App from "@/App";
import { Toaster } from "@/components/ui/sonner";
import { queryClient } from "@/queryClient";
import "@/index.css";
import { applyTheme } from "@/theme/colors";

applyTheme(document.documentElement);

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element");
createRoot(root).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<App />
			</BrowserRouter>
			<Toaster richColors position="bottom-right" />
		</QueryClientProvider>
	</StrictMode>,
);
