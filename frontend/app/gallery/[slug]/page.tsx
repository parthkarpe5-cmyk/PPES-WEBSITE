"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import {
    ArrowLeft,
    Calendar,
    MapPin,
    X,
    ChevronLeft,
    ChevronRight,
    Quote,
    Maximize2,
} from "lucide-react"
import { getGalleryItem } from "@/lib/gallery-data"

function Lightbox({
    images,
    currentIndex,
    onClose,
    onSelect,
}: {
    images: { src: string; alt: string }[]
    currentIndex: number
    onClose: () => void
    onSelect: (index: number) => void
}) {
    const image = images[currentIndex]
    const count = images.length
    const touchStartX = useRef<number | null>(null)
    const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])

    const prev = useCallback(() => onSelect((currentIndex - 1 + count) % count), [currentIndex, count, onSelect])
    const next = useCallback(() => onSelect((currentIndex + 1) % count), [currentIndex, count, onSelect])

    // Keyboard controls + lock page scroll while open
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
            else if (e.key === "ArrowLeft") prev()
            else if (e.key === "ArrowRight") next()
        }
        window.addEventListener("keydown", onKey)
        const overflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = overflow
        }
    }, [onClose, prev, next])

    // Keep the active thumbnail in view
    useEffect(() => {
        thumbRefs.current[currentIndex]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
    }, [currentIndex])

    // Preload neighbours so next/prev feel instant
    useEffect(() => {
        if (count < 2) return
        ;[images[(currentIndex + 1) % count], images[(currentIndex - 1 + count) % count]].forEach((img) => {
            const el = new window.Image()
            el.src = img.src
        })
    }, [currentIndex, count, images])

    return (
        <div
            className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
        >
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-3 text-sm text-white/70">
                <span>
                    {currentIndex + 1} / {count}
                </span>
                <button
                    onClick={onClose}
                    className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                    aria-label="Close"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* Main image */}
            <div
                className="relative flex flex-1 items-center justify-center px-4 md:px-20 min-h-0"
                onClick={(e) => {
                    if (e.target === e.currentTarget) onClose()
                }}
                onTouchStart={(e) => {
                    touchStartX.current = e.touches[0].clientX
                }}
                onTouchEnd={(e) => {
                    if (touchStartX.current === null) return
                    const dx = e.changedTouches[0].clientX - touchStartX.current
                    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
                    touchStartX.current = null
                }}
            >
                {count > 1 && (
                    <button
                        onClick={prev}
                        className="absolute left-2 md:left-6 z-10 hidden sm:flex rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
                        aria-label="Previous photo"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </button>
                )}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt || "Gallery photo"}
                    className="max-h-full max-w-full select-none rounded-lg object-contain animate-in fade-in duration-300"
                    draggable={false}
                />

                {count > 1 && (
                    <button
                        onClick={next}
                        className="absolute right-2 md:right-6 z-10 hidden sm:flex rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
                        aria-label="Next photo"
                    >
                        <ChevronRight className="h-6 w-6" />
                    </button>
                )}
            </div>

            {/* Caption */}
            <p className="min-h-[2rem] px-6 pt-3 text-center text-sm text-white/75">
                {image.alt}
            </p>

            {/* Thumbnail strip */}
            {count > 1 && (
                <div className="flex gap-2 overflow-x-auto px-4 pb-4 pt-2 justify-start md:justify-center [scrollbar-width:none]">
                    {images.map((img, i) => (
                        <button
                            key={img.src + i}
                            ref={(el) => {
                                thumbRefs.current[i] = el
                            }}
                            onClick={() => onSelect(i)}
                            className={`relative h-14 w-20 flex-shrink-0 overflow-hidden rounded-md transition-all ${
                                i === currentIndex ? "ring-2 ring-gold opacity-100" : "opacity-50 hover:opacity-90"
                            }`}
                            aria-label={`Show photo ${i + 1}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default function GalleryDetailPage() {
    const params = useParams()
    const slug = params.slug as string
    const item = getGalleryItem(slug)
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
    const closeLightbox = useCallback(() => setLightboxIndex(null), [])

    if (!item) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <p className="text-6xl">🔍</p>
                    <h1 className="mt-4 text-2xl font-bold text-deep-blue font-display">
                        Gallery Item Not Found
                    </h1>
                    <Link
                        href="/gallery"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky/90"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Gallery
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <>
            {/* Lightbox */}
            {lightboxIndex !== null && (
                <Lightbox
                    images={item.images}
                    currentIndex={lightboxIndex}
                    onClose={closeLightbox}
                    onSelect={setLightboxIndex}
                />
            )}

            {/* Large header */}
            <section className="relative flex h-72 items-end md:h-96 overflow-hidden">
                {item.images.length === 0 ? (
                    <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${item.gradient} text-6xl`}>
                        {item.icon}
                    </div>
                ) : item.thumbnailHeaderStyle ? (
                    <img
                        src={item.thumbnail}
                        alt={item.title}
                        style={item.thumbnailHeaderStyle}
                    />
                ) : (
                    <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        className="object-cover object-center"
                        style={item.thumbnailRotate ? { transform: `rotate(${item.thumbnailRotate}deg)`, transformOrigin: "center", scale: "1.5" } : undefined}
                        priority
                    />
                )}
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative mx-auto w-full max-w-7xl px-6 pb-10">
                    <Link
                        href="/gallery"
                        className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Gallery
                    </Link>
                    <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl font-display">
                        {item.title}
                    </h1>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/75">
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {item.date}
                        </span>
                        {item.location && (
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-4 w-4" />
                                {item.location}
                            </span>
                        )}
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="relative bg-[#FFFBF3] py-16">
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage: "radial-gradient(rgba(31, 78, 121, 0.07) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                    }}
                />
                <div className="relative mx-auto max-w-7xl px-6">
                    {/* Description */}
                    <div className="mx-auto max-w-3xl">
                        <h2 className="text-xl font-bold text-deep-blue font-display">About This Event</h2>
                        <div className="mt-2 h-1 w-12 rounded-full bg-gold" />
                        <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
                            {item.description}
                        </p>
                    </div>

                    {/* Image grid */}
                    <div className="mt-16">
                        <h2 className="text-xl font-bold text-deep-blue font-display">Photo Gallery</h2>
                        <div className="mt-2 h-1 w-12 rounded-full bg-gold" />
                        {item.images.length === 0 ? (
                            <p className="mt-8 text-sm text-muted-foreground">Photos coming soon.</p>
                        ) : (
                        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
                            {item.images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setLightboxIndex(index)}
                                    className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted transition-shadow hover:shadow-lg"
                                    aria-label={`Open photo ${index + 1}${img.alt ? `: ${img.alt}` : ""}`}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={img.src}
                                        alt={img.alt || `${item.title} photo ${index + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/25" />
                                    <div className="absolute right-3 top-3 rounded-full bg-black/40 p-2 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                                        <Maximize2 className="h-4 w-4" />
                                    </div>
                                    {img.alt && (
                                        <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-6 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                            {img.alt}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                        )}
                    </div>

                    {/* Video embed placeholder */}
                     {item.videoUrl && (
                        <div className="mt-16">
                            <h2 className="text-xl font-bold text-deep-blue font-display">Video</h2>
                            <div className="mt-2 h-1 w-12 rounded-full bg-gold" />
                            <div className="mt-8 flex aspect-video items-center justify-center rounded-xl bg-deep-blue/5">
                                <p className="text-muted-foreground">Video coming soon</p>
                            </div>
                        </div>
                    )}

                    {/* Student quote */}
                     {item.studentQuote && (
                        <div className="mx-auto mt-16 max-w-2xl">
                            <div className="flex flex-col items-center rounded-2xl border border-gold/20 bg-gold/5 px-8 py-10 text-center font-display">
                                <Quote className="h-8 w-8 text-gold" />
                                <blockquote className="mt-4 text-lg font-medium italic leading-relaxed text-deep-blue">
                                    &ldquo;{item.studentQuote.text}&rdquo;
                                </blockquote>
                                <cite className="mt-4 text-sm font-semibold not-italic text-muted-foreground">
                                    — {item.studentQuote.author}
                                </cite>
                            </div>
                        </div>
                    )}

                     {/* Back button */}
                    <div className="mt-16 text-center">
                        <Link
                            href="/gallery"
                            className="inline-flex items-center gap-2 rounded-lg border-2 border-sky px-7 py-3.5 text-sm font-semibold text-sky transition-all hover:bg-sky hover:text-white"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Gallery
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
