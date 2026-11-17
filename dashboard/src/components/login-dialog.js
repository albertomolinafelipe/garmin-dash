import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { nhost } from "@/auth";
import { NhostLogo } from "@/components/nhost-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const UNAUTHORIZED_REDIRECT_URL = "https://youtu.be/8QxIIz1yEsA?si=aKlDcIzuWnKclwgj&t=44";
export function isUnauthorizedEmailError(reason) {
    if (!(reason instanceof Error))
        return false;
    return /sign\s*up is disabled|user not found/i.test(reason.message);
}
export function LoginDialog({ open, onAuthenticated, }) {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [codeSent, setCodeSent] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState(null);
    if (!open)
        return null;
    let submitLabel = "Send code";
    if (codeSent)
        submitLabel = "Verify code";
    if (pending)
        submitLabel = "Please wait…";
    async function submit(event) {
        event.preventDefault();
        setPending(true);
        setError(null);
        try {
            if (!codeSent) {
                await nhost.auth.signInOTPEmail({ email: email.trim() });
                setCodeSent(true);
                return;
            }
            await nhost.auth.verifySignInOTPEmail({
                email: email.trim(),
                otp: otp.trim(),
            });
            onAuthenticated();
        }
        catch (reason) {
            if (!codeSent && isUnauthorizedEmailError(reason)) {
                window.location.replace(UNAUTHORIZED_REDIRECT_URL);
                return;
            }
            setError(reason instanceof Error ? reason.message : "Authentication failed");
        }
        finally {
            setPending(false);
        }
    }
    return (_jsx("div", { className: "fixed inset-0 z-[1200] flex items-center justify-center bg-black/70 p-4", children: _jsxs("div", { className: "bg-card text-card-foreground relative w-full max-w-sm rounded-xl border p-6 shadow-xl", children: [_jsxs("div", { className: "mb-4 text-center", children: [_jsx(NhostLogo, { className: "mx-auto mb-2 size-11" }), _jsx("h2", { className: "text-xl font-semibold", children: "Garmin Dashboard" }), _jsx("p", { className: "text-muted-foreground text-sm", children: codeSent
                                ? "Enter the one-time code sent to your email."
                                : "Sign in with your authorized email address." })] }), _jsxs("form", { onSubmit: submit, className: "flex flex-col gap-4", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "email", children: "Email" }), _jsx(Input, { id: "email", type: "email", autoComplete: "email", value: email, disabled: codeSent || pending, onChange: (event) => setEmail(event.target.value), required: true, autoFocus: true })] }), codeSent ? (_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx(Label, { htmlFor: "otp", children: "One-time code" }), _jsx(Input, { id: "otp", inputMode: "numeric", autoComplete: "one-time-code", value: otp, disabled: pending, onChange: (event) => setOtp(event.target.value), required: true })] })) : null, error ? _jsx("p", { className: "text-destructive text-sm", children: error }) : null, _jsx(Button, { type: "submit", className: "w-full", disabled: pending, children: submitLabel }), codeSent ? (_jsx(Button, { type: "button", variant: "ghost", onClick: () => {
                                setCodeSent(false);
                                setOtp("");
                                setError(null);
                            }, children: "Use another email" })) : null] })] }) }));
}
