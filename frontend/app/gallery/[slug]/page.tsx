"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useGalleryItem } from "@/lib/albums"
import { AlbumView } from "@/components/gallery/album-view"

export default function GalleryDetailPage() {
    const params = useParams()
    const slug = params.slug as string
    const { item, loading } = useGalleryItem(slug)

    if (!item && loading) {
        return <div className="min-h-[60vh]" />
    }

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

    return <AlbumView item={item} />
}
