import { signOut } from "@/lib/auth-client"

/** Signs out with a full page load, so no client data stays in memory. */
export async function signOutAndLeave() {
  await signOut()
  window.location.assign("/portal/login")
}
