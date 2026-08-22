import { MongoClient, type Collection, type Db, type ObjectId } from "mongodb"

/**
 * MongoDB connection.
 *
 * Serverless functions get frozen and thawed rather than torn down, so opening
 * a fresh client per request would exhaust the connection pool fast. We cache
 * the connect promise on `globalThis` so every warm invocation - and every hot
 * reload in dev - reuses one client.
 *
 * Required env var:
 *   MONGODB_URI   e.g. mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority
 * Optional:
 *   MONGODB_DB    database name (defaults to "ourii")
 */

const DB_NAME = process.env.MONGODB_DB || "ourii"
export const APPLICATIONS = "applications"

declare global {
  // eslint-disable-next-line no-var
  var _ouriiMongo: Promise<MongoClient> | undefined
}

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add it to .env.local for local development, " +
        "and to your Vercel project's environment variables for production.",
    )
  }

  if (!global._ouriiMongo) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      retryWrites: true,
    })
    global._ouriiMongo = client.connect()
  }

  return global._ouriiMongo
}

export async function getDb(): Promise<Db> {
  const client = await getClient()
  return client.db(DB_NAME)
}

/** A submitted model application, as stored. */
export interface ApplicationDoc {
  _id?: ObjectId
  fullName: string
  email: string
  phone?: string
  age: string
  country: string
  instagram?: string
  tiktok?: string
  twitter?: string
  existingPlatform: string
  currentEarnings: string
  hoursPerWeek: string
  contentComfort: string
  showsFace: string
  referral: string
  about: string
  status: "new" | "reviewing" | "accepted" | "declined"
  createdAt: Date
  meta: {
    userAgent?: string
    country?: string
  }
}

export async function applicationsCollection(): Promise<Collection<ApplicationDoc>> {
  const db = await getDb()
  const col = db.collection<ApplicationDoc>(APPLICATIONS)

  // Cheap to call repeatedly - Mongo no-ops when the index already exists.
  // The unique email index is what stops the same person submitting twice.
  await Promise.all([
    col.createIndex({ createdAt: -1 }),
    col.createIndex({ email: 1 }, { unique: true }),
    col.createIndex({ status: 1 }),
  ]).catch(() => {
    // Index creation failing must never take down a submission.
  })

  return col
}
