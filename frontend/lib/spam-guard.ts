/**
 * Simple spam protection for the Contact and Join forms (no outside account needed).
 *
 * - Honeypot: the forms have a hidden "website" field. People never see it, bots fill it in.
 * - Too fast: real people take a few seconds to fill a form; bots submit instantly.
 * - Wrong site: requests must come from our own pages.
 * - Rate limit: at most a few emails per visitor (IP) in a short window.
 * - Size limits: reject absurdly long fields.
 *
 * The rate limit is kept in memory, so it resets when Vercel starts a fresh server.
 * It still stops the common case of one script sending many requests in a row.
 */

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_PER_WINDOW = 5
const MIN_FILL_MS = 3000 // 3 seconds

const hits = new Map<string, number[]>()

export type SpamResult =
    | { ok: true }
    | { ok: false; silent: true } // pretend success, send nothing
    | { ok: false; silent: false; status: number; message: string }

function clientIp(request: Request): string {
    const fwd = request.headers.get("x-forwarded-for") || ""
    return fwd.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown"
}

function sameSite(request: Request): boolean {
    const origin = request.headers.get("origin")
    if (!origin) return false
    try {
        const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || ""
        return new URL(origin).host === host
    } catch {
        return false
    }
}

function rateLimited(ip: string): boolean {
    const now = Date.now()
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
    recent.push(now)
    hits.set(ip, recent)
    if (hits.size > 5000) {
        // keep memory small
        for (const [key, times] of hits) {
            if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
        }
    }
    return recent.length > MAX_PER_WINDOW
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Checks a form submission. `limits` maps field names to their maximum length.
 */
export function checkSubmission(
    request: Request,
    body: Record<string, unknown>,
    limits: Record<string, number>
): SpamResult {
    // Honeypot filled, or submitted faster than a person could type: quietly drop it.
    if (typeof body.website === "string" && body.website.trim() !== "") {
        return { ok: false, silent: true }
    }
    const startedAt = Number(body.startedAt)
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
        return { ok: false, silent: true }
    }

    if (!sameSite(request)) {
        return { ok: false, silent: false, status: 403, message: "Please submit the form from our website." }
    }

    for (const [field, max] of Object.entries(limits)) {
        const value = body[field]
        if (value != null && String(value).length > max) {
            return { ok: false, silent: false, status: 400, message: "Some fields are too long. Please shorten them and try again." }
        }
    }

    if (typeof body.email !== "string" || !EMAIL_RE.test(body.email)) {
        return { ok: false, silent: false, status: 400, message: "Please enter a valid email address." }
    }

    if (rateLimited(clientIp(request))) {
        return {
            ok: false,
            silent: false,
            status: 429,
            message: "Too many messages from your connection. Please wait a few minutes and try again.",
        }
    }

    return { ok: true }
}
