"use client"

import { useEffect, useState } from "react"
import { collection, doc, getDoc, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import {
    builtInCategories,
    categoryLabels,
    galleryItems,
    getGalleryItem,
    type GalleryItem,
} from "@/lib/gallery-data"

/** Firestore collection that holds albums added from the admin portal. */
export const ALBUMS_COLLECTION = "albums"
/** Firestore collection that holds gallery sections created from the admin portal (document id = slug). */
export const SECTIONS_COLLECTION = "sections"

export interface Section {
    id: string
    label: string
}

export const builtInSections: Section[] = builtInCategories.map((id) => ({ id, label: categoryLabels[id] }))

/** Shape of an album document in Firestore (document id = slug). */
export interface AlbumDoc {
    title: string
    /** Section id: a built-in one ("events", …) or one from the sections collection */
    category: string
    /** ISO date, e.g. "2026-12-10" */
    date: string
    location?: string
    participants?: string
    shortDescription: string
    description: string
    /** Index into images used as the cover photo */
    coverIndex: number
    images: { src: string; alt: string }[]
    createdAt?: number
    updatedAt?: number
}

const categoryStyle: Record<string, { gradient: string; icon: string }> = {
    events: { gradient: "from-sky-500 to-blue-700", icon: "📸" },
    felicitations: { gradient: "from-amber-400 to-orange-600", icon: "🏆" },
    trips: { gradient: "from-green-500 to-emerald-700", icon: "🚌" },
    competitions: { gradient: "from-pink-500 to-fuchsia-700", icon: "🎨" },
}

/** "2026-12-10" -> "10 December 2026" */
export function formatAlbumDate(iso: string): string {
    const d = new Date(iso + "T00:00:00")
    if (Number.isNaN(d.getTime())) return iso
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export function albumToGalleryItem(slug: string, a: AlbumDoc, sectionLabel?: string): GalleryItem {
    const cover = a.images[a.coverIndex] ?? a.images[0]
    return {
        slug,
        title: a.title,
        category: a.category,
        categoryLabel: sectionLabel,
        date: formatAlbumDate(a.date),
        location: a.location || undefined,
        participants: a.participants || undefined,
        description: a.description,
        shortDescription: a.shortDescription,
        thumbnail: cover?.src ?? "",
        images: a.images,
        ...(categoryStyle[a.category] ?? { gradient: "from-sky-500 to-blue-700", icon: "📸" }),
    }
}

/** Turns a title into a URL-safe slug, e.g. "Sports Day 2026" -> "sports-day-2026". */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60)
}

export async function fetchAlbumDocs(): Promise<{ id: string; data: AlbumDoc }[]> {
    const snap = await getDocs(collection(db, ALBUMS_COLLECTION))
    return snap.docs
        .map((d) => ({ id: d.id, data: d.data() as AlbumDoc }))
        .sort((a, b) => (b.data.date || "").localeCompare(a.data.date || ""))
}

/** Sections created in the admin portal, oldest first. */
export async function fetchCustomSections(): Promise<Section[]> {
    const snap = await getDocs(collection(db, SECTIONS_COLLECTION))
    return snap.docs
        .map((d) => ({ id: d.id, label: String(d.data().label || d.id), createdAt: Number(d.data().createdAt || 0) }))
        .sort((a, b) => a.createdAt - b.createdAt)
        .map(({ id, label }) => ({ id, label }))
}

/** True if a new section name matches an existing one (ignoring case, spaces and punctuation). */
export function findSimilarSection(name: string, sections: Section[]): Section | undefined {
    const key = slugify(name)
    return sections.find((s) => s.id === key || slugify(s.label) === key)
}

/**
 * All gallery albums: albums from the admin portal (newest first) followed by
 * the albums built into the code. Shows the built-in ones straight away and
 * adds the portal albums once they load.
 */
export function useGalleryItems(): { items: GalleryItem[]; sections: Section[] } {
    const [remote, setRemote] = useState<GalleryItem[]>([])
    const [custom, setCustom] = useState<Section[]>([])
    useEffect(() => {
        let alive = true
        Promise.all([fetchAlbumDocs(), fetchCustomSections().catch(() => [] as Section[])])
            .then(([docs, sections]) => {
                if (!alive) return
                const labels = new Map(sections.map((s) => [s.id, s.label]))
                const builtIn = new Set(galleryItems.map((i) => i.slug))
                setCustom(sections)
                setRemote(
                    docs
                        .filter((d) => !builtIn.has(d.id) && d.data.images?.length)
                        .map((d) => albumToGalleryItem(d.id, d.data, labels.get(d.data.category)))
                )
            })
            .catch((err) => console.error("Could not load albums", err))
        return () => {
            alive = false
        }
    }, [])
    return { items: [...remote, ...galleryItems], sections: [...builtInSections, ...custom] }
}

/** One album by slug: built-in first, otherwise looked up in Firestore. */
export function useGalleryItem(slug: string): { item: GalleryItem | undefined; loading: boolean } {
    const builtIn = getGalleryItem(slug)
    const [remote, setRemote] = useState<GalleryItem | undefined>()
    const [loading, setLoading] = useState(!builtIn)
    useEffect(() => {
        if (builtIn || !slug) return
        let alive = true
        getDoc(doc(db, ALBUMS_COLLECTION, slug))
            .then(async (snap) => {
                if (!alive || !snap.exists()) return
                const data = snap.data() as AlbumDoc
                let label: string | undefined
                if (!categoryLabels[data.category]) {
                    const sec = await getDoc(doc(db, SECTIONS_COLLECTION, data.category)).catch(() => null)
                    label = sec?.exists() ? String(sec.data().label) : undefined
                }
                if (alive) setRemote(albumToGalleryItem(snap.id, data, label))
            })
            .catch((err) => console.error("Could not load album", err))
            .finally(() => alive && setLoading(false))
        return () => {
            alive = false
        }
    }, [slug, builtIn])
    return { item: builtIn ?? remote, loading }
}
