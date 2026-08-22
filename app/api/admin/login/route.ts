import { NextResponse } from "next/server"
import { checkPassword, createToken, cookieOptions, SESSION_COOKIE } from "@/lib/auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// Slows brute force on a single shared password.
const attempts = new Map<string, number[]>()
const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 8

function tooManyAttempts(ip: string): boolean {
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  attempts.set(ip, recent)
  return recent.length > MAX_ATTEMPTS
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"

    if (tooManyAttempts(ip)) {
      return NextResponse.json(
        { ok: false, message: "Too many attempts. Wait 15 minutes and try again." },
        { status: 429 },
      )
    }

    const { password } = (await req.json()) as { password?: string }

    if (!password || !checkPassword(password)) {
      return NextResponse.json({ ok: false, message: "Incorrect password." }, { status: 401 })
    }

    const res = NextResponse.json({ ok: true })
    res.cookies.set(SESSION_COOKIE, createToken(), cookieOptions)
    return res
  } catch (error) {
    console.error("[admin/login]", error)
    return NextResponse.json(
      { ok: false, message: "Login is not configured. Check ADMIN_PASSWORD and ADMIN_SECRET." },
      { status: 500 },
    )
  }
}
