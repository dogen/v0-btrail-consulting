"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ConfirmDelete } from "./confirm-delete"
import { deleteAudit } from "@/lib/audit-api"

/** Admin only: for when a client asks for everything to be deleted. */
export function DeleteAudit({ auditId }: { auditId: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Delete this audit</CardTitle>
        <CardDescription>
          Only you can see this. Use it when a client asks you to delete everything.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ConfirmDelete
          trigger={<Button variant="destructive">Delete audit and documents</Button>}
          title="Delete this audit and everything in it?"
          description="This removes the audit, its documents, results, report and activity from the portal for good. The client’s sign-in stays. Copies on your own computer aren’t affected."
          action="Delete everything"
          onConfirm={async () => {
            await deleteAudit(auditId)
            window.location.assign("/portal/audits")
          }}
        />
      </CardContent>
    </Card>
  )
}
