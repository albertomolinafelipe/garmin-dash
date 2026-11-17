import { jsx as _jsx } from "react/jsx-runtime";
import { Toaster as Sonner } from "sonner";
function currentTheme() {
    if (typeof document === "undefined")
        return "light";
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
function Toaster(props) {
    return (_jsx(Sonner, { theme: currentTheme(), className: "toaster group", style: {
            "--normal-bg": "var(--popover)",
            "--normal-text": "var(--popover-foreground)",
            "--normal-border": "var(--border)",
        }, ...props }));
}
export { Toaster };
