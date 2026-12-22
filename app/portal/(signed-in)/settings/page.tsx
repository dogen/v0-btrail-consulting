import { ChangePasswordForm } from "@/components/portal/change-password-form"
import { requireViewer } from "@/lib/session"

export default async function SettingsPage() {
  const viewer = await requireViewer()
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Signed in as {viewer.email}</p>
      </div>
      <ChangePasswordForm email={viewer.email} />
    </div>
  )
}
