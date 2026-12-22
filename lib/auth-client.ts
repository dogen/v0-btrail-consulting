"use client"

import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient()

export const { changePassword, signIn, signOut, useSession } = authClient
