import type { Metadata } from "next"
import { AdminShell } from "@/components/admin/admin-shell"

export const metadata: Metadata = {
    title: "PPES Admin — P.P.E.S.",
    robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-[70vh] bg-[#F7F9FB] pt-24 pb-16">
            <AdminShell>{children}</AdminShell>
        </div>
    )
}
