import { NextResponse } from "next/server"
import { del } from "@vercel/blob"
import { verifyAdmin } from "@/lib/admin-auth"

/** Deletes photos from Blob storage (used when an album or a photo is removed). */
export async function POST(request: Request) {
    const email = await verifyAdmin(request)
    if (!email) return NextResponse.json({ error: "Not allowed" }, { status: 403 })

    const { urls } = (await request.json()) as { urls?: unknown }
    const list = Array.isArray(urls)
        ? urls.filter((u): u is string => typeof u === "string" && /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/gallery\//i.test(u))
        : []
    if (list.length) await del(list)
    return NextResponse.json({ deleted: list.length })
}
