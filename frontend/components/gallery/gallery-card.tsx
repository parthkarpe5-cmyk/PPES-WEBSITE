import Link from "next/link"
import Image from "next/image"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"
import { categoryLabels, type GalleryItem } from "@/lib/gallery-data"

/** Album card used on the Gallery page and in the admin preview. */
export function GalleryCard({ item }: { item: GalleryItem }) {
    return (
        <div className="group overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-xl hover:shadow-sky/8">
            {/* Thumbnail Image */}
            <div className="relative flex h-52 items-center justify-center overflow-hidden">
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
                        unoptimized
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent transition-all group-hover:bg-black/20 z-10" />
                {/* Category badge */}
                <span className="absolute right-3 top-3 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {item.categoryLabel ?? categoryLabels[item.category] ?? item.category}
                </span>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-lg font-bold text-deep-blue group-hover:text-sky transition-colors font-display">
                    {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-sky" />
                        {item.date}
                    </span>
                    {item.location && (
                        <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-saffron" />
                            {item.location}
                        </span>
                    )}
                    {item.participants && (
                        <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-gold" />
                            {item.participants}
                        </span>
                    )}
                </div>

                <Link
                    href={`/gallery/${item.slug}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-saffron/10 px-4 py-2.5 text-sm font-semibold text-saffron transition-all hover:bg-saffron hover:text-white"
                >
                    View Gallery
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>
    )
}
