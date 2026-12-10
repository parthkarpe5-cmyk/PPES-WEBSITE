import { NextResponse } from "next/server"
import { Resend } from "resend"
import { checkSubmission } from "@/lib/spam-guard"

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

const FIELDS: [string, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["age", "Age"],
  ["village", "Village / Town"],
  ["role", "Joining as"],
  ["availability", "Availability"],
  ["motivation", "Why they want to join"],
]

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body?.name || !body?.email) {
      return NextResponse.json(
        { success: false, message: "Name and email are required." },
        { status: 400 }
      )
    }

    const check = checkSubmission(request, body, {
      name: 100,
      email: 200,
      phone: 30,
      age: 10,
      village: 100,
      role: 60,
      availability: 200,
      motivation: 3000,
    })
    if (!check.ok) {
      if (check.silent) return NextResponse.json({ success: true, message: "Email sent" })
      return NextResponse.json({ success: false, message: check.message }, { status: check.status })
    }

    const apiKey = process.env.RESEND_API_KEY
    const senderEmail = process.env.SENDER_EMAIL
    const recipientEmail = process.env.RECIPIENT_EMAIL

    if (!apiKey || !senderEmail || !recipientEmail) {
      console.error("Email service environment variables are missing.")
      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      )
    }

    const rows = FIELDS.map(
      ([key, label]) =>
        `<p><strong>${label}:</strong> ${escapeHtml(body[key] || "N/A").replace(/\n/g, "<br/>")}</p>`
    ).join("\n")

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.5;color:#111">
        <h2>New Join Us Application - PPES Website</h2>
        ${rows}
        <p><strong>Submitted At:</strong> ${escapeHtml(body.createdAt || new Date().toISOString())}</p>
      </div>
    `

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: senderEmail,
      to: recipientEmail,
      replyTo: body.email,
      subject: `New Join Us Application - ${String(body.role || "PPES Website").slice(0, 80)}`,
      html,
    })

    if (error) {
      console.error("Resend error (join):", error)
      return NextResponse.json(
        { success: false, message: "Failed to send email." },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: "Email sent" })
  } catch (error) {
    console.error("Join API error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to process join request." },
      { status: 500 }
    )
  }
}
