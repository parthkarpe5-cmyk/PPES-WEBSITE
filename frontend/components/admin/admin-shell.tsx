"use client"

import { createContext, useContext, useEffect, useState } from "react"
import Link from "next/link"
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User } from "firebase/auth"
import { toast } from "sonner"
import { KeyRound, LayoutDashboard, Loader2, LogOut } from "lucide-react"
import { auth } from "@/lib/firebase"
import { btnPrimary, btnSecondary, inputCls } from "@/components/admin/styles"

/* Signs the admin in once for every /admin page and shares the signed-in user. */

const AdminUserContext = createContext<User | null>(null)

export function useAdminUser(): User {
    const user = useContext(AdminUserContext)
    if (!user) throw new Error("useAdminUser must be used inside AdminShell")
    return user
}

export async function authHeaders(user: User): Promise<Record<string, string>> {
    return { Authorization: `Bearer ${await user.getIdToken()}` }
}

export function AdminShell({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null | undefined>(undefined)
    const [isAdmin, setIsAdmin] = useState<boolean | null>(null)

    useEffect(
        () =>
            onAuthStateChanged(auth, async (u) => {
                setUser(u)
                setIsAdmin(null)
                if (!u) return
                try {
                    const res = await fetch("/api/admin/me", { headers: await authHeaders(u) })
                    setIsAdmin(res.ok)
                } catch {
                    setIsAdmin(false)
                }
            }),
        []
    )

    if (user === undefined || (user && isAdmin === null)) {
        return (
            <Centered>
                <Loader2 className="h-6 w-6 animate-spin text-sky" />
            </Centered>
        )
    }
    if (!user) return <LoginForm />
    if (!isAdmin) {
        return (
            <Centered>
                <div className="max-w-sm rounded-2xl border border-border bg-white p-8 text-center">
                    <p className="font-semibold text-deep-blue">This account doesn&apos;t have admin access.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Signed in as {user.email}. Ask Parth to add you.</p>
                    <button className={`${btnSecondary} mt-6`} onClick={() => signOut(auth)}>
                        <LogOut className="h-4 w-4" /> Sign out
                    </button>
                </div>
            </Centered>
        )
    }

    return (
        <AdminUserContext.Provider value={user}>
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl bg-deep-blue px-4 py-3 text-white sm:px-5">
                    <Link href="/admin" className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-saffron">
                            <LayoutDashboard className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                            <span className="block font-display text-base font-bold leading-tight">PPES Admin</span>
                            <span className="block truncate text-xs text-white/70">{user.email}</span>
                        </span>
                    </Link>
                    <div className="flex flex-shrink-0 gap-1.5">
                        <Link href="/admin/account" className="rounded-lg p-2 text-white/90 hover:bg-white/10" aria-label="Change password" title="Change password">
                            <KeyRound className="h-4 w-4" />
                        </Link>
                        <button className="rounded-lg p-2 text-white/90 hover:bg-white/10" onClick={() => signOut(auth)} aria-label="Sign out" title="Sign out">
                            <LogOut className="h-4 w-4" />
                        </button>
                    </div>
                </div>
                {children}
            </div>
        </AdminUserContext.Provider>
    )
}

export function Centered({ children }: { children: React.ReactNode }) {
    return <div className="flex min-h-[50vh] items-center justify-center px-6">{children}</div>
}

function LoginForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [busy, setBusy] = useState(false)

    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        setBusy(true)
        try {
            await signInWithEmailAndPassword(auth, email.trim(), password)
        } catch {
            toast.error("Wrong email or password.")
        } finally {
            setBusy(false)
        }
    }

    const forgot = async () => {
        if (!email.trim()) return toast.error("Type your email first, then tap “Forgot password”.")
        try {
            await sendPasswordResetEmail(auth, email.trim())
        } catch {
            /* don't reveal whether the account exists */
        }
        toast.success("If this email has an account, a reset link is on its way.")
    }

    return (
        <Centered>
            <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-deep-blue font-display">PPES Admin</h1>
                <p className="mt-1 text-sm text-muted-foreground">Sign in to the management dashboard.</p>
                <label className="mt-6 block text-sm font-medium text-deep-blue">
                    Email
                    <input type="email" required autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label className="mt-4 block text-sm font-medium text-deep-blue">
                    Password
                    <input type="password" required autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>
                <button type="submit" disabled={busy} className={`${btnPrimary} mt-6 w-full`}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
                </button>
                <button type="button" onClick={forgot} className="mt-4 w-full text-center text-sm text-sky hover:underline">
                    Forgot password
                </button>
            </form>
        </Centered>
    )
}
