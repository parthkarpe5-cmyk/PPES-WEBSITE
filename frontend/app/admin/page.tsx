"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Award, CalendarDays, GraduationCap, Images, Plus, Users } from "lucide-react"
import { fetchAlbumDocs } from "@/lib/albums"
import { galleryItems } from "@/lib/gallery-data"
import { adminModules } from "@/lib/admin-modules"
import { DemoBadge } from "@/components/admin/demo-parts"

const summary = [
    { label: "Students", hint: "Total registered", icon: Users },
    { label: "Educators", hint: "Verified members", icon: Award },
    { label: "Examinations", hint: "Active & upcoming", icon: GraduationCap },
    { label: "Programmes", hint: "Ongoing initiatives", icon: CalendarDays },
]

export default function AdminDashboardPage() {
    const [gallery, setGallery] = useState<{ albums: number; photos: number } | null>(null)

    useEffect(() => {
        fetchAlbumDocs()
            .then((docs) => {
                const builtInPhotos = galleryItems.reduce((n, g) => n + g.images.length, 0)
                setGallery({
                    albums: docs.length + galleryItems.length,
                    photos: docs.reduce((n, d) => n + d.data.images.length, 0) + builtInPhotos,
                })
            })
            .catch(() => setGallery(null))
    }, [])

    return (
        <div>
            <div className="mb-5">
                <h1 className="text-2xl font-bold text-deep-blue font-display sm:text-3xl">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Organisation overview · Management control</p>
            </div>

            {/* Overview */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {summary.map(({ label, hint, icon: Icon }) => (
                    <div key={label} className="rounded-2xl border border-border bg-white p-4">
                        <div className="flex items-center justify-between">
                            <Icon className="h-5 w-5 text-sky" />
                            <DemoBadge small />
                        </div>
                        <p className="mt-3 font-display text-2xl font-bold text-deep-blue">—</p>
                        <p className="text-sm font-semibold text-deep-blue">{label}</p>
                        <p className="text-xs text-muted-foreground">{hint}</p>
                    </div>
                ))}
            </div>

            {/* Live module */}
            <h2 className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-green-500" /> Live now
            </h2>
            <div className="mt-3 overflow-hidden rounded-2xl border-2 border-saffron/40 bg-white">
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                    <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-saffron text-white">
                        <Images className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="font-display text-lg font-bold text-deep-blue">Gallery</p>
                        <p className="text-sm text-muted-foreground">
                            {gallery ? `${gallery.albums} albums · ${gallery.photos} photos on the website` : "Create, edit and publish event albums"}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link
                            href="/admin/gallery?new=1"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-semibold text-white hover:bg-saffron/90 sm:flex-none"
                        >
                            <Plus className="h-4 w-4" /> New album
                        </Link>
                        <Link
                            href="/admin/gallery"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-deep-blue hover:border-sky hover:text-sky sm:flex-none"
                        >
                            Manage <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Modules */}
            <div className="mt-8 flex items-end justify-between gap-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Administration</h2>
                <span className="text-xs text-muted-foreground">Previews · coming soon</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {adminModules.map((m) => (
                    <Link
                        key={m.slug}
                        href={`/admin/${m.slug}`}
                        className="group flex flex-col rounded-2xl border border-border bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-md"
                    >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${m.accent}`}>
                            <m.icon className="h-5 w-5" />
                        </span>
                        <p className="mt-3 text-sm font-semibold leading-snug text-deep-blue">{m.title}</p>
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{m.summary}</p>
                        <span className="mt-auto pt-3">
                            {m.slug === "website" ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-green-700">
                                    Gallery live
                                </span>
                            ) : (
                                <DemoBadge small />
                            )}
                        </span>
                    </Link>
                ))}
            </div>

            <p className="mt-8 text-center text-xs text-muted-foreground">
                This dashboard is a preview of the planned PPES Management System. Only the Gallery is connected to real data.
            </p>
        </div>
    )
}
