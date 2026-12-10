"use client"

import { useState } from "react"
import Image from "next/image"
import { categoryLabels } from "@/lib/gallery-data"
import { builtInSections, useGalleryItems } from "@/lib/albums"
import { GalleryCard } from "@/components/gallery/gallery-card"

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState<string>("all")

    const { items: galleryItems, sections } = useGalleryItems()
    const builtInIds = new Set(builtInSections.map((s) => s.id))
    // Built-in sections always show as filters; sections made in the admin portal show once they have an album
    const filterSections = [
        { id: "all", label: categoryLabels.all },
        ...sections.filter((s) => builtInIds.has(s.id) || galleryItems.some((i) => i.category === s.id)),
    ]

    const filtered =
        activeFilter === "all"
            ? galleryItems
            : galleryItems.filter((item) => item.category === activeFilter)

    const sectionTints = ["bg-[#FFFBF3]", "bg-[#F2F8FB]"]
    const dotPattern = {
        backgroundImage: "radial-gradient(rgba(31, 78, 121, 0.07) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
    }

    return (
        <>
            {/* Hero banner with photo */}
            <section className="relative overflow-hidden py-24 md:py-32">
                <Image
                    src="/ppes/events/my_health_my_growth/mhmg10.jpg"
                    alt=""
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/90 via-deep-blue/75 to-sky/60" />
                <div className="relative mx-auto max-w-7xl px-6 text-center font-display">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                        Our Gallery
                    </span>
                    <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                        Moments That Define Us
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-white/80">
                        A visual journey through our events, felicitations, trips, and competitions.
                        Every moment tells a story of growth and impact.
                    </p>
                    <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gold" />
                </div>
            </section>

            {/* Filter bar */}
            <section className="border-b border-border/60 bg-white py-5">
                <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 px-6">
                    {filterSections.map(({ id: cat, label }) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${activeFilter === cat
                                    ? "bg-sky text-white shadow-md shadow-sky/20"
                                    : "border border-border bg-white text-muted-foreground hover:border-sky hover:text-sky"
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Category sections */}
            {activeFilter === "all" ? (
                sections
                    .filter((s) => galleryItems.some((i) => i.category === s.id))
                    .map(({ id: cat, label }, idx) => {
                        const items = galleryItems.filter((i) => i.category === cat)
                        return (
                            <section
                                key={cat}
                                className={`relative py-16 ${sectionTints[idx % 2]}`}
                            >
                                <div className="pointer-events-none absolute inset-0" style={dotPattern} />
                                <div className="relative mx-auto max-w-7xl px-6">
                                    <h2 className="text-2xl font-bold text-deep-blue font-display">
                                        {label}
                                    </h2>
                                    <div className="mt-2 h-1 w-12 rounded-full bg-gold" />
                                    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                                        {items.map((item) => (
                                            <GalleryCard key={item.slug} item={item} />
                                        ))}
                                    </div>
                                </div>
                            </section>
                        )
                    })
            ) : (
                <section className={`relative py-16 ${sectionTints[0]}`}>
                    <div className="pointer-events-none absolute inset-0" style={dotPattern} />
                    <div className="relative mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((item) => (
                            <GalleryCard key={item.slug} item={item} />
                        ))}
                    </div>
                </section>
            )}
        </>
    )
}
