// Set a new password for an existing portal user and sign them out everywhere.
// Usage: npm run user:reset -- --email client@example.com
// The new password is generated and printed once.
import { hashPassword } from "better-auth/crypto"
import { Pool } from "pg"
import { parseArgs } from "node:util"
import { randomBytes, randomUUID } from "node:crypto"

const { values } = parseArgs({ options: { email: { type: "string" } } })
const email = values.email?.trim().toLowerCase()

if (!email) {
  console.error("Usage: npm run user:reset -- --email client@example.com")
  process.exit(1)
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Run via: npm run user:reset -- ...")
  process.exit(1)
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 })
const db = await pool.connect().catch((err) => {
  console.error(`Could not connect to the database: ${err.message}`)
  process.exit(1)
})

try {
  const { rows: users } = await db.query('SELECT "id" FROM "user" WHERE lower("email") = $1', [email])
  if (users.length === 0) {
    const { rows } = await db.query('SELECT "email" FROM "user" ORDER BY "createdAt"')
    console.error(`No portal account for ${email}.`)
    console.error(rows.length ? `Existing accounts: ${rows.map((r) => r.email).join(", ")}` : "There are no accounts yet.")
    process.exitCode = 1
  } else {
    const userId = users[0].id
    const password = randomBytes(12).toString("base64url")
    const hash = await hashPassword(password)

    await db.query("BEGIN")
    const updated = await db.query(
      `UPDATE "account" SET "password" = $1, "updatedAt" = now()
       WHERE "userId" = $2 AND "providerId" = 'credential'`,
      [hash, userId],
    )
    if (updated.rowCount === 0) {
      await db.query(
        `INSERT INTO "account" ("id", "accountId", "providerId", "userId", "password")
         VALUES ($1, $2, 'credential', $2, $3)`,
        [randomUUID(), userId, hash],
      )
    }
    await db.query('DELETE FROM "session" WHERE "userId" = $1', [userId])
    await db.query("COMMIT")

    console.log(`Password reset for ${email}. Any open sessions were signed out.`)
    console.log(`New password: ${password}`)
  }
} catch (err) {
  await db.query("ROLLBACK").catch(() => {})
  console.error(`Reset failed, nothing was changed: ${err.message}`)
  process.exitCode = 1
} finally {
  db.release()
  await pool.end()
}
