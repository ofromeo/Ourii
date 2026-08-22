import { NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { applicationsCollection } from "@/lib/mongodb"
import { isAuthed } from "@/lib/auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const STATUSES = ["new", "reviewing", "accepted", "declined"] as const
type Status = (typeof STATUSES)[number]

/** GET - list every application, newest first. */
export async function GET() {
  if (!(await isAuthed())) {
    return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 })
  }

  try {
    const collection = await applicationsCollection()
    const docs = await collection.find({}).sort({ createdAt: -1 }).limit(1000).toArray()

    return NextResponse.json({
      ok: true,
      applications: docs.map((doc) => ({
        ...doc,
        _id: String(doc._id),
        createdAt: doc.createdAt?.toISOString?.() ?? null,
      })),
    })
  } catch (error) {
    console.error("[admin/submissions] GET", error)
    return NextResponse.json(
      { ok: false, message: "Could not reach the database. Check MONGODB_URI." },
      { status: 500 },
    )
  }
}

/** PATCH - move an application through the review pipeline. */
export async function PATCH(req: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 })
  }

  try {
    const { id, status } = (await req.json()) as { id?: string; status?: Status }

    if (!id || !ObjectId.isValid(id) || !status || !STATUSES.includes(status)) {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 })
    }

    const collection = await applicationsCollection()
    await collection.updateOne({ _id: new ObjectId(id) }, { $set: { status } })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[admin/submissions] PATCH", error)
    return NextResponse.json({ ok: false, message: "Update failed." }, { status: 500 })
  }
}

/** DELETE - remove an application permanently. */
export async function DELETE(req: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 })
  }

  try {
    const { id } = (await req.json()) as { id?: string }

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 })
    }

    const collection = await applicationsCollection()
    await collection.deleteOne({ _id: new ObjectId(id) })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[admin/submissions] DELETE", error)
    return NextResponse.json({ ok: false, message: "Delete failed." }, { status: 500 })
  }
}
