import { betterAuth } from "better-auth"
import { Pool } from "pg"
import { MIN_PASSWORD_LENGTH } from "@/lib/password"

// Email/password auth backed by the same Neon database as the portal data
// (DATABASE_URL is Neon's pooled connection string, so a tiny pg pool per
// serverless instance is safe). The signing secret comes from AUTH_SECRET —
// better-auth reads it (or BETTER_AUTH_SECRET) from the environment.
//
// Public sign-up is disabled: accounts are created by us with
// `npm run user:create`. The sign-in email decides which audits a client can
// see (lib/session.ts), so users must never be able to change it themselves.
export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL, max: 1 }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: MIN_PASSWORD_LENGTH,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  trustedOrigins: [
    "https://btrail-consulting.netlify.app",
    "https://btrail.io",
    "https://www.btrail.io",
  ],
})
