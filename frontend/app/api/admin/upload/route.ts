import { NextResponse } from "next/server"
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client"
import { verifyAdmin } from "@/lib/admin-auth"

const MAX_PHOTO_BYTES = 8 * 1024 * 1024 // photos are shrunk on the phone first; this is a safety cap

/**
 * Hands out short-lived upload tokens for Vercel Blob, but only to signed-in admins.
 * The photo itself goes straight from the phone to Blob storage.
 */
export async function POST(request: Request) {
    const body = (await request.json()) as HandleUploadBody

    if (body.type === "blob.generate-client-token") {
        const email = await verifyAdmin(request)
        if (!email) {
            return NextResponse.json({ error: "Not allowed" }, { status: 403 })
        }
    }

    try {
        const result = await handleUpload({
            body,
            request,
            onBeforeGenerateToken: async (pathname) => {
                if (!pathname.startsWith("gallery/")) throw new Error("Bad path")
                return {
                    allowedContentTypes: ["image/jpeg", "image/png", "image/webp"],
                    maximumSizeInBytes: MAX_PHOTO_BYTES,
                    addRandomSuffix: true,
                }
            },
        })
        return NextResponse.json(result)
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 400 })
    }
}
