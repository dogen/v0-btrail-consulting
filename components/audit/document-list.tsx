"use client"

import { useEffect, useState } from "react"
import { FileText, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ConfirmDelete } from "./confirm-delete"
import { deleteDocument, listDocuments, type AuditDocument } from "@/lib/audit-api"

export function DocumentList({ auditId }: { auditId: string }) {
  const [documents, setDocuments] = useState<AuditDocument[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    listDocuments(auditId)
      .then((docs) => !cancelled && setDocuments(docs))
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : "Could not load documents"))
    return () => {
      cancelled = true
    }
  }, [auditId])

  const remove = async (document: AuditDocument) => {
    await deleteDocument(auditId, document.id)
    setDocuments((docs) => docs?.filter((d) => d.id !== document.id) ?? null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Documents</CardTitle>
        <CardDescription>
          Files uploaded for this audit. You can delete any of them at any time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {!error && !documents && <p className="text-sm text-muted-foreground">Loading...</p>}
        {documents?.length === 0 && (
          <p className="text-sm text-muted-foreground">No documents are stored for this audit.</p>
        )}
        <ul className="space-y-2">
          {documents?.map((document) => (
            <li
              key={document.id}
              className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 py-2 pl-3 pr-1"
            >
              <span className="flex min-w-0 items-center gap-2">
                <FileText className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate text-sm">{document.filename}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {Math.max(1, Math.round(document.size_bytes / 1024))} KB
                </span>
              </span>
              <ConfirmDelete
                trigger={
                  <Button variant="ghost" size="icon-lg" aria-label={`Delete ${document.filename}`}>
                    <Trash2 className="size-4" />
                  </Button>
                }
                title={`Delete ${document.filename}?`}
                description="The file is removed from the portal for good and can’t be restored. If your audit isn’t finished, we may need you to upload it again. Findings already in your report stay there."
                action="Delete document"
                onConfirm={() => remove(document)}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
