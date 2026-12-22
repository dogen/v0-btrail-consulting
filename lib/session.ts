import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

// proxy.ts only checks that the session cookie exists (it runs on the edge,
// no DB access) — these guards do the real, DB-backed validation.

/**
 * Who is asking. Every query for client data must filter on this: clients see
 * only audits whose owner_email is their sign-in email; admins see all of them.
 *
 *   WHERE (${viewer.isAdmin}::boolean OR lower(owner_email) = ${viewer.email})
 */
export interface Viewer {
  email: string
  isAdmin: boolean
}

const adminEmails = (process.env.PORTAL_ADMIN_EMAILS ?? "austin@btrail.io")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)

function toViewer(user: { email: string }): Viewer {
  const email = user.email.trim().toLowerCase()
  return { email, isAdmin: adminEmails.includes(email) }
}

/** Server-page guard: redirects to the login page when unauthenticated. */
export async function requireViewer(): Promise<Viewer> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/portal/login")
  return toViewer(session.user)
}

/** API-route guard: returns the viewer, or a 401 response to send back. */
export async function requireApiViewer(request: Request): Promise<Viewer | NextResponse> {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) {
    return NextResponse.json({ detail: "Not authenticated" }, { status: 401 })
  }
  return toViewer(session.user)
}
