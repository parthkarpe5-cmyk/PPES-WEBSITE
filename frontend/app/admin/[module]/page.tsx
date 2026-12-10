"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, Images, Info } from "lucide-react"
import { getAdminModule } from "@/lib/admin-modules"
import { DemoBadge, SampleChartView, SampleTableView } from "@/components/admin/demo-parts"

export default function AdminModulePage() {
    const { module: slug } = useParams<{ module: string }>()
    const m = getAdminModule(slug)

    if (!m) {
        return (
            <div className="rounded-2xl border border-border bg-white p-8 text-center">
                <p className="font-semibold text-deep-blue">This section doesn&apos;t exist.</p>
                <Link href="/admin" className="mt-4 inline-block text-sm text-sky hover:underline">
                    Back to dashboard
                </Link>
            </div>
        )
    }

    return (
        <div>
            <Link href="/admin" className="mb-4 inline-flex items-center gap-1 text-sm text-sky hover:underline">
                <ArrowLeft className="h-4 w-4" /> Dashboard
            </Link>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                    <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${m.accent}`}>
                        <m.icon className="h-6 w-6" />
                    </span>
                    <div>
                        <h1 className="text-2xl font-bold text-deep-blue font-display">{m.title}</h1>
                        <p className="text-sm text-muted-foreground">{m.summary}</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                        <button
                            key={a}
                            disabled
                            title="Coming soon"
                            className="cursor-not-allowed rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-muted-foreground opacity-70"
                        >
                            {a}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <p>
                    <DemoBadge /> <span className="ml-1">This screen is a preview. Names and numbers below are samples, not real records, and buttons are turned off.</span>
                </p>
            </div>

            {m.slug === "website" && (
                <Link
                    href="/admin/gallery"
                    className="mt-5 flex items-center gap-4 rounded-2xl border-2 border-saffron/40 bg-white p-5 transition-colors hover:border-saffron"
                >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-saffron text-white">
                        <Images className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                        <span className="flex items-center gap-2 font-semibold text-deep-blue">
                            Gallery <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-green-700">Live</span>
                        </span>
                        <span className="text-sm text-muted-foreground">Create or edit event albums on the website</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-saffron" />
                </Link>
            )}

            {m.stats && (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {m.stats.map((s) => (
                        <div key={s.label} className="rounded-2xl border border-dashed border-amber-300 bg-white p-4">
                            <p className="font-display text-xl font-bold text-deep-blue/40">{s.value}</p>
                            <p className="text-xs text-muted-foreground">{s.label}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
                {m.chart && <SampleChartView chart={m.chart} />}
                {m.table && <SampleTableView table={m.table} />}
            </div>

            {m.note && <p className="mt-4 text-sm text-muted-foreground">{m.note}</p>}

            <div className="mt-6 rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-lg font-bold text-deep-blue">What this section will do</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {m.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-deep-blue">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky" />
                            {f}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
