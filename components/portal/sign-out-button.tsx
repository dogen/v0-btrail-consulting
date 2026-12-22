"use client"

import { LogOut } from "lucide-react"
import { signOutAndLeave } from "@/lib/sign-out"

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={signOutAndLeave}
      className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted w-full"
    >
      <LogOut className="w-5 h-5" />
      Sign Out
    </button>
  )
}
