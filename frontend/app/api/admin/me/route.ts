import { NextResponse } from "next/server"
import { verifyAdmin } from "@/lib/admin-auth"

/** Tells the admin page whether the signed-in user may manage albums. */
export async function GET(request: Request) {
    const email = await verifyAdmin(request)
    return NextResponse.json({ admin: Boolean(email) }, { status: email ? 200 : 403 })
}
