import { NextResponse } from "next/server"
import { applicationsCollection, diagnose, DIAGNOSIS_HINTS, type ApplicationDoc } from "@/lib/mongodb"
import { validate, ALL_FIELDS, HONEYPOT_FIELD, type FormValues } from "@/lib/validation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * POST /api/apply - receives a model application and writes it to MongoDB.
 *
 * Defences, cheapest first:
 *   1. honeypot field that only a bot would fill
 *   2. per-IP rate limit
 *   3. schema validation (selects must match their own options)
 *   4. unique index on email, so a double-click can't create duplicates
 */

// In-memory rate limit. Resets when the serverless instance recycles, which is
// fine for this volume. Swap for Upstash/Redis if you ever need it to be strict
// across instances.
const hits = new Map<string, number[]>()
const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_PER_WINDOW = 5

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)

  // Opportunistic cleanup so the map can't grow without bound.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }

  return recent.length > MAX_PER_WINDOW
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return req.headers.get("x-real-ip") ?? "unknown"
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as FormValues & Record<string, unknown>

    // 1. Honeypot - hidden in the DOM, invisible to humans.
    if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].length > 0) {
      // Report success so the bot doesn't learn to retry.
      return NextResponse.json({ ok: true })
    }

    // 2. Rate limit.
    if (rateLimited(clientIp(req))) {
      return NextResponse.json(
        { ok: false, message: "Too many applications from this connection. Try again later." },
        { status: 429 },
      )
    }

    // 3. Validate.
    const errors = validate(body)
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 })
    }

    // Build the document from the schema only - anything extra the client sent
    // is dropped rather than written through.
    const doc: Partial<ApplicationDoc> = {}
    for (const field of ALL_FIELDS) {
      const value = typeof body[field.name] === "string" ? body[field.name].trim() : ""
      if (value) {
        ;(doc as Record<string, unknown>)[field.name] = value
      }
    }

    const collection = await applicationsCollection()

    await collection.insertOne({
      ...(doc as ApplicationDoc),
      status: "new",
      createdAt: new Date(),
      meta: {
        userAgent: req.headers.get("user-agent") ?? undefined,
        country: req.headers.get("x-vercel-ip-country") ?? undefined,
      },
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    // Duplicate email - the unique index fired.
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return NextResponse.json(
        {
          ok: false,
          errors: {
            email: "We already have an application from this email. Check your inbox for our reply.",
          },
        },
        { status: 409 },
      )
    }

    // Classify without ever echoing the driver's message: it can contain the
    // full connection string, password included.
    const diagnosis = diagnose(error)

    console.error(
      `[apply] submission failed (${diagnosis}):`,
      error instanceof Error ? error.message : error,
    )
    console.error(`[apply] fix: ${DIAGNOSIS_HINTS[diagnosis]}`)

    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong on our end. Please try again in a moment.",
        // Short, non-sensitive code so you can tell configuration problems
        // apart from real outages in the browser's Network tab.
        code: diagnosis,
        // Full explanation only outside production.
        ...(process.env.NODE_ENV !== "production" ? { fix: DIAGNOSIS_HINTS[diagnosis] } : {}),
      },
      { status: 500 },
    )
  }
}
