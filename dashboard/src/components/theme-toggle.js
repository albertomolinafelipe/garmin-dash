import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { iconifyIcon } from "@/lib/activity-types";
const Sun = iconifyIcon("mdi:white-balance-sunny");
const Moon = iconifyIcon("mdi:weather-night");
function currentTheme() {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
export function ThemeToggle() {
    const [theme, setTheme] = useState(() => currentTheme());
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem("theme", theme);
        }
        catch {
            /* localStorage unavailable — theme just won't persist */
        }
    }, [theme]);
    return (_jsxs(Button, { variant: "ghost", className: "w-full justify-start", onClick: () => setTheme((t) => (t === "dark" ? "light" : "dark")), children: [theme === "dark" ? (_jsx(Sun, { className: "size-4" })) : (_jsx(Moon, { className: "size-4" })), "Theme"] }));
}
