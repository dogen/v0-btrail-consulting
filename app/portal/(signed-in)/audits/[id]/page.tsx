import { AuditDetail } from "@/components/audit/audit-detail"
import { requireViewer } from "@/lib/session"

export default async function AuditDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const viewer = await requireViewer()
  const { id } = await params
  return <AuditDetail auditId={id} isAdmin={viewer.isAdmin} />
}
