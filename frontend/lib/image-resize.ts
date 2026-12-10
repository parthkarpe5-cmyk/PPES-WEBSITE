/** Longest side of an uploaded photo, in pixels. */
export const MAX_PHOTO_SIDE = 1600
const JPEG_QUALITY = 0.8

/**
 * Shrinks a photo in the browser before upload (phone photos are often 3–8 MB;
 * this brings them to roughly 200–400 KB). Keeps the phone's rotation.
 */
export async function resizePhoto(file: File): Promise<Blob> {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" })
    const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(bitmap.width, bitmap.height))
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas not supported")
    ctx.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()
    return new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process photo"))), "image/jpeg", JPEG_QUALITY)
    )
}
