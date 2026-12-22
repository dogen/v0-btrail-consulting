import { NextResponse } from "next/server"
import { z } from "zod"
import { sql } from "@/lib/db"
import { requireApiViewer } from "@/lib/session"

const uuid = z.string().uuid()

// Permanently deletes one document, plus the activity entry that names it.
// One statement, so either both go or neither does.
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; documentId: string }> },
) {
  const viewer = await requireApiViewer(request)
  if (viewer instanceof NextResponse) return viewer

  const { id, documentId } = await params
  if (!uuid.safeParse(id).success || !uuid.safeParse(documentId).success) {
    return NextResponse.json({ detail: "Document not found" }, { status: 404 })
  }

  const [deleted] = await sql`
    WITH mine AS (
      SELECT id, reference FROM audits
      WHERE id = ${id}
        AND (${viewer.isAdmin}::boolean OR lower(owner_email) = ${viewer.email})
    ), gone AS (
      DELETE FROM audit_documents d
      USING mine
      WHERE d.id = ${documentId} AND d.audit_id = mine.id
      RETURNING d.id, d.audit_id, d.filename, mine.reference
    ), cleared AS (
      DELETE FROM activity_events e
      USING gone
      WHERE e.audit_id = gone.audit_id
        AND e.title = 'Document uploaded'
        AND e.description = gone.filename || ' — ' || gone.reference
    )
    SELECT id FROM gone
  `
  if (!deleted) {
    return NextResponse.json({ detail: "Document not found" }, { status: 404 })
  }
  return NextResponse.json({ document_id: deleted.id })
}
