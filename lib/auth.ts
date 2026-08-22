import { createHmac, timingSafeEqual, randomBytes } from "node:crypto"
import { cookies } from "next/headers"

/**
 * Minimal admin session for the submissions dashboard.
 *
 * One shared password (ADMIN_PASSWORD) exchanged for an HMAC-signed, httpOnly
 * cookie. No user accounts, because there's exactly one operator. The signature
 * means a visitor can't mint their own session cookie, and the expiry is inside
 * the signed payload so it can't be extended client-side.
 *
 * Required env vars:
 *   ADMIN_PASSWORD  the password you'll type at /admin
 *   ADMIN_SECRET    a long random string used to sign sessions
 *                   generate one with:  openssl rand -hex 32
 */

export const SESSION_COOKIE = "ourii_admin"
const MAX_AGE_SECONDS = 60 * 60 * 12 // 12 hours

function secret(): string {
  const value = process.env.ADMIN_SECRET
  if (!value || value.length < 16) {
    throw new Error(
      "ADMIN_SECRET is missing or too short. Generate one with `openssl rand -hex 32` " +
        "and add it to your environment variables.",
    )
  }
  return value
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex")
}

/** Constant-time string compare that tolerates unequal lengths. */
function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) {
    // Still burn a comparison so the timing doesn't leak the length.
    timingSafeEqual(bufA, bufA)
    return false
  }
  return timingSafeEqual(bufA, bufB)
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) {
    throw new Error("ADMIN_PASSWORD is not set. Add it to your environment variables.")
  }
  return safeEqual(input, expected)
}

export function createToken(): string {
  const expires = Date.now() + MAX_AGE_SECONDS * 1000
  const nonce = randomBytes(8).toString("hex")
  const payload = `${expires}.${nonce}`
  return `${payload}.${sign(payload)}`
}

export function verifyToken(token: string | undefined): boolean {
  if (!token) return false

  const parts = token.split(".")
  if (parts.length !== 3) return false

  const [expires, nonce, signature] = parts
  const payload = `${expires}.${nonce}`

  if (!safeEqual(signature, sign(payload))) return false

  const expiresAt = Number(expires)
  return Number.isFinite(expiresAt) && Date.now() < expiresAt
}

/** True when both admin env vars are present and usable. */
export function isAdminConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD &&
      process.env.ADMIN_SECRET &&
      process.env.ADMIN_SECRET.length >= 16,
  )
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE_SECONDS,
}

/**
 * True when the caller has a valid admin session.
 * Never throws: if ADMIN_SECRET is missing or malformed we deny access and log
 * it, rather than surfacing an unhandled 500 to the browser.
 */
export async function isAuthed(): Promise<boolean> {
  try {
    const store = await cookies()
    return verifyToken(store.get(SESSION_COOKIE)?.value)
  } catch (error) {
    console.error("[auth] session check failed - is ADMIN_SECRET set?", error)
    return false
  }
}
