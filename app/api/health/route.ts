import { NextResponse } from "next/server"
import { getDb, diagnose, DIAGNOSIS_HINTS } from "@/lib/mongodb"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * GET /api/health - production diagnostic.
 *
 * Visit https://your-site.vercel.app/api/health to see whether the deployed
 * environment can actually reach MongoDB, and what to fix if it can't.
 *
 * Deliberately returns only booleans and a short code - never the connection
 * string, credentials, or the raw driver message, any of which can contain the
 * password. Safe to leave deployed.
 */
export async function GET() {
  const env = {
    MONGODB_URI: Boolean(process.env.MONGODB_URI),
    MONGODB_DB: Boolean(process.env.MONGODB_DB),
    ADMIN_PASSWORD: Boolean(process.env.ADMIN_PASSWORD),
    ADMIN_SECRET: Boolean(process.env.ADMIN_SECRET),
  }

  const missing = Object.entries(env)
    .filter(([, present]) => !present)
    .map(([key]) => key)

  if (!env.MONGODB_URI) {
    return NextResponse.json(
      {
        ok: false,
        env,
        missing,
        database: { connected: false, diagnosis: "not_configured" },
        fix: DIAGNOSIS_HINTS.not_configured,
      },
      { status: 503 },
    )
  }

  const started = Date.now()

  try {
    const db = await getDb()
    await db.command({ ping: 1 })

    // Prove writes work too - a read-only user pings fine but fails on insert.
    const probe = db.collection("_healthcheck")
    const inserted = await probe.insertOne({ at: new Date() })
    await probe.deleteOne({ _id: inserted.insertedId })

    const applications = await db.collection("applications").countDocuments({})

    return NextResponse.json({
      ok: true,
      env,
      missing,
      database: {
        connected: true,
        canWrite: true,
        applications,
        latencyMs: Date.now() - started,
      },
      note:
        missing.length > 0
          ? `Database is fine, but these are unset: ${missing.join(", ")}`
          : "All good.",
    })
  } catch (error) {
    const diagnosis = diagnose(error)
    console.error("[health] database check failed:", error)

    return NextResponse.json(
      {
        ok: false,
        env,
        missing,
        database: { connected: false, diagnosis, latencyMs: Date.now() - started },
        fix: DIAGNOSIS_HINTS[diagnosis],
      },
      { status: 503 },
    )
  }
}
