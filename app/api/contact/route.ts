import { NextResponse } from "next/server"
import { z } from "zod"
import { receivesOptions } from "@/lib/marketing-content"

const CONTACT_RECIPIENT = "austin@btrail.io"
// Austin's OpenClaw assistant. Blind copied, so a reply-all never exposes it to
// the person who wrote in. The privacy page discloses this copy.
const ASSISTANT_RECIPIENT = "btrail@agentmail.to"
// Used only by this form.
const AGENTMAIL_INBOX = "btrail-website@agentmail.to"

const contactSchema = z.object({
  // No line breaks: the name goes into the email subject.
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(1, "Name is required")
    .max(200)
    .regex(/^[^\r\n]*$/, "Name must be on one line"),
  email: z.string().trim().email("A valid email is required").max(320),
  location: z.string().trim().max(200).optional().or(z.literal("")),
  receives: z.enum(receivesOptions).optional(),
  message: z.string().trim().max(5000).optional().or(z.literal("")),
  // Honeypot: hidden from humans, bots fill it in.
  company: z.string().optional(),
})

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json(
      { detail: parsed.error.issues[0]?.message ?? "Invalid submission" },
      { status: 400 },
    )
  }
  const { name, email, location, receives, message, company } = parsed.data

  // Honeypot tripped: report success without sending anything.
  if (company) {
    return NextResponse.json({ ok: true })
  }

  const apiKey = process.env.AGENTMAIL_API_KEY
  if (!apiKey) {
    console.error("AGENTMAIL_API_KEY is not set")
    return NextResponse.json({ detail: "Contact service unavailable" }, { status: 503 })
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    receives ? `Receives: ${receives}` : null,
    location ? `Well location: ${location}` : null,
    "",
    message || "(no message)",
  ].filter((line) => line !== null)

  const res = await fetch(
    `https://api.agentmail.to/v0/inboxes/${AGENTMAIL_INBOX}/messages/send`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: [CONTACT_RECIPIENT],
        bcc: [ASSISTANT_RECIPIENT],
        reply_to: email,
        subject: `btrail.io contact: ${name}`,
        text: lines.join("\n"),
      }),
    },
  )

  if (!res.ok) {
    console.error("AgentMail send failed", res.status, await res.text().catch(() => ""))
    return NextResponse.json({ detail: "Failed to send message" }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
