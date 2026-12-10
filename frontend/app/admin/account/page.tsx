"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { reauthenticateWithCredential, updatePassword, EmailAuthProvider } from "firebase/auth"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { PASSWORD_RULES } from "@/lib/password-rules"
import { useAdminUser } from "@/components/admin/admin-shell"
import { btnPrimary, btnSecondary, inputCls } from "@/components/admin/styles"

export default function AccountPage() {
    const user = useAdminUser()
    const router = useRouter()
    const onDone = () => router.push("/admin")
    const [current, setCurrent] = useState("")
    const [next, setNext] = useState("")
    const [confirm, setConfirm] = useState("")
    const [busy, setBusy] = useState(false)
    const ok = next.length >= 6 && next === confirm && current.length > 0

    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!ok || !user.email) return
        setBusy(true)
        try {
            await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, current))
            await updatePassword(user, next)
            toast.success("Password changed.")
            onDone()
        } catch (err) {
            const code = (err as { code?: string }).code || ""
            toast.error(
                code.includes("wrong-password") || code.includes("invalid-credential")
                    ? "Your current password is wrong."
                    : code.includes("password-does-not-meet-requirements")
                      ? "That password isn't strong enough."
                      : "Could not change the password."
            )
        } finally {
            setBusy(false)
        }
    }

    return (
        <form onSubmit={submit} className="mx-auto max-w-md rounded-2xl border border-border bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-deep-blue font-display">Change password</h2>
            <label className="mt-6 block text-sm font-medium text-deep-blue">
                Current password
                <input type="password" autoComplete="current-password" className={inputCls} value={current} onChange={(e) => setCurrent(e.target.value)} />
            </label>
            <label className="mt-4 block text-sm font-medium text-deep-blue">
                New password
                <input type="password" autoComplete="new-password" className={inputCls} value={next} onChange={(e) => setNext(e.target.value)} />
            </label>
            <p className="mt-3 text-xs text-muted-foreground">At least 6 characters. Tips for a strong password:</p>
            <ul className="mt-1 space-y-1 text-xs">
                {PASSWORD_RULES.map((r) => (
                    <li key={r.label} className={r.test(next) ? "text-green-700" : "text-muted-foreground"}>
                        {r.test(next) ? "✓" : "○"} {r.label}
                    </li>
                ))}
            </ul>
            <label className="mt-4 block text-sm font-medium text-deep-blue">
                Repeat new password
                <input type="password" autoComplete="new-password" className={inputCls} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </label>
            {confirm && next !== confirm && <p className="mt-1 text-xs text-red-600">The passwords don&apos;t match.</p>}
            <div className="mt-6 flex gap-3">
                <button type="submit" className={btnPrimary} disabled={!ok || busy}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save
                </button>
                <button type="button" className={btnSecondary} onClick={onDone}>
                    Cancel
                </button>
            </div>
        </form>
    )
}
