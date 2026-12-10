import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Gallery Admin — P.P.E.S.",
    robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return <div className="min-h-[70vh] bg-[#F7F9FB] pt-24 pb-16">{children}</div>
}
