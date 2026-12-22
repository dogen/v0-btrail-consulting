"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { changePassword } from "@/lib/auth-client"
import { MIN_PASSWORD_LENGTH } from "@/lib/password"

export function ChangePasswordForm({ email }: { email: string }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const currentPassword = String(data.get("current") ?? "")
    const newPassword = String(data.get("new") ?? "")
    setDone(false)

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(`Use at least ${MIN_PASSWORD_LENGTH} characters for the new password.`)
      return
    }
    if (newPassword !== data.get("confirm")) {
      setError("The new passwords don’t match.")
      return
    }
    if (newPassword === currentPassword) {
      setError("The new password is the same as the current one.")
      return
    }

    setBusy(true)
    setError(null)
    try {
      const { error: failure } = await changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      })
      if (failure) {
        setError(
          failure.code === "INVALID_PASSWORD"
            ? "The current password is wrong."
            : (failure.message ?? "Your password wasn’t changed. Please try again."),
        )
        return
      }
      form.reset()
      setDone(true)
    } catch {
      setError("Could not reach the server. Your password may not have changed.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle className="text-lg">Change password</CardTitle>
        <CardDescription>Changing it signs you out on your other devices.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Lets password managers match the change to the right account. */}
          <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
          <div className="space-y-2">
            <Label htmlFor="current">Current password</Label>
            <Input id="current" name="current" type="password" required autoComplete="current-password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new">New password</Label>
            <Input
              id="new"
              name="new"
              type="password"
              required
              maxLength={128}
              autoComplete="new-password"
              aria-describedby="new-hint"
            />
            <p id="new-hint" className="text-xs text-muted-foreground">
              At least {MIN_PASSWORD_LENGTH} characters.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm">New password again</Label>
            <Input id="confirm" name="confirm" type="password" required maxLength={128} autoComplete="new-password" />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {done && (
            <p role="status" className="text-sm">
              Password changed. Use the new one next time you sign in.
            </p>
          )}
          <Button type="submit" disabled={busy}>
            {busy ? "Changing..." : "Change password"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
