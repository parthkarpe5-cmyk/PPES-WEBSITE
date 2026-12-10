import { createRemoteJWKSet, jwtVerify } from "jose"

// Google's public keys for Firebase Auth ID tokens.
const JWKS = createRemoteJWKSet(
    new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
)

/** Emails allowed to manage albums, from the ADMIN_EMAILS env var (comma separated). */
export function adminEmails(): string[] {
    return (process.env.ADMIN_EMAILS || "")
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean)
}

/**
 * Checks the Firebase ID token in the request's Authorization header.
 * Returns the admin's email, or null if the caller is not a signed-in admin.
 */
export async function verifyAdmin(request: Request): Promise<string | null> {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    const header = request.headers.get("authorization") || ""
    const token = header.startsWith("Bearer ") ? header.slice(7) : ""
    if (!projectId || !token) return null
    try {
        const { payload } = await jwtVerify(token, JWKS, {
            issuer: `https://securetoken.google.com/${projectId}`,
            audience: projectId,
        })
        const email = typeof payload.email === "string" ? payload.email.toLowerCase() : ""
        return email && adminEmails().includes(email) ? email : null
    } catch {
        return null
    }
}
