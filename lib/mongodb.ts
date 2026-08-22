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
  // eslint-disable-next-line no-var
  var _ouriiIndexed: boolean | undefined
}

/** Thrown when the server is missing its database configuration. */
export class MongoConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "MongoConfigError"
  }
}

/** True when MONGODB_URI is present. Used by the health check. */
export function hasMongoConfig(): boolean {
  return Boolean(process.env.MONGODB_URI)
}

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new MongoConfigError(
      "MONGODB_URI is not set. Locally: add it to .env.local. " +
        "On Vercel: Settings > Environment Variables, then redeploy.",
    )
  }

  if (!global._ouriiMongo) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      // Kept well under Vercel's function ceiling so a network problem
      // surfaces as a clean error rather than a hard function timeout.
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
      retryWrites: true,
    })

    global._ouriiMongo = client.connect().catch((error) => {
      // Clear the cache so the next request retries, instead of the instance
      // being stuck with a permanently rejected promise.
      global._ouriiMongo = undefined
      throw error
    })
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

  // Only attempt this once per warm instance. Previously it ran on every
  // request, adding three round trips to every cold start on Vercel.
  if (!global._ouriiIndexed) {
    global._ouriiIndexed = true
    Promise.all([
      col.createIndex({ createdAt: -1 }),
      col.createIndex({ email: 1 }, { unique: true }),
      col.createIndex({ status: 1 }),
    ]).catch((error) => {
      // Index creation failing must never take down a submission, but do let
      // the next invocation try again.
      global._ouriiIndexed = undefined
      console.error("[mongodb] index creation failed:", error)
    })
  }

  return col
}

/**
 * Turns a driver error into a short, non-sensitive code.
 * Never return the raw message to a browser - it can contain the full
 * connection string, including the password.
 */
export type DbDiagnosis =
  | "not_configured"
  | "auth_failed"
  | "dns_failed"
  | "unreachable"
  | "bad_uri"
  | "no_permission"
  | "unknown"

export function diagnose(error: unknown): DbDiagnosis {
  if (error instanceof MongoConfigError) return "not_configured"

  const message = error instanceof Error ? error.message : String(error)
  const name = error instanceof Error ? error.name : ""

  // Parse errors are identified by the class name as much as the text - the
  // driver's messages ("URI malformed", "Password contains unescaped
  // characters") share no common keyword.
  if (
    name === "MongoParseError" ||
    name === "MongoInvalidArgumentError" ||
    /Invalid scheme|Invalid connection string|MongoParseError|URI malformed|unescaped characters|cannot have port number|option .* is not supported/i.test(
      message,
    )
  ) {
    return "bad_uri"
  }

  if (/bad auth|Authentication failed|AuthenticationFailed/i.test(message)) return "auth_failed"
  if (/querySrv|ENOTFOUND|EAI_AGAIN|getaddrinfo/i.test(message)) return "dns_failed"
  if (/not authorized|Unauthorized/i.test(message)) return "no_permission"
  if (
    name === "MongoServerSelectionError" ||
    name === "MongoNetworkError" ||
    name === "MongoNetworkTimeoutError" ||
    /timed out|ETIMEDOUT|ECONNREFUSED|ECONNRESET|ServerSelectionError|connection.*closed|whitelist|not allowed to connect/i.test(
      message,
    )
  ) {
    return "unreachable"
  }
  return "unknown"
}

/**
 * Strips credentials out of an error message so it can safely be shown in a
 * response. Driver errors sometimes embed the whole connection string.
 */
export function redact(error: unknown): string {
  let message = error instanceof Error ? error.message : String(error)

  // Strongest guarantee first: if the real password appears anywhere in the
  // message, remove that exact string. Handles passwords containing "@",
  // which defeat pattern matching.
  const uri = process.env.MONGODB_URI
  if (uri) {
    const schemeEnd = uri.indexOf("://")
    if (schemeEnd !== -1) {
      const afterScheme = uri.slice(schemeEnd + 3)
      const lastAt = afterScheme.lastIndexOf("@")
      if (lastAt !== -1) {
        const userinfo = afterScheme.slice(0, lastAt)
        const firstColon = userinfo.indexOf(":")
        const password = firstColon === -1 ? "" : userinfo.slice(firstColon + 1)
        if (password.length > 2) {
          message = message.split(password).join("***")
        }
      }
    }
  }

  // Then the general patterns. Both are greedy up to the LAST "@" in a run of
  // non-whitespace, so a password containing "@" is still fully covered.
  message = message.replace(/\/\/[^\s]*@/g, "//***:***@")
  message = message.replace(/[A-Za-z0-9._%-]+:[^\s]+@/g, "***:***@")

  return message.slice(0, 400)
}

/**
 * Describes the SHAPE of the connection string without revealing it.
 * This is what pins down a "works locally, fails in production" mismatch:
 * the value pasted into a hosting dashboard often picks up quotes, whitespace
 * or a truncation that the local file never had.
 */
export function inspectUriShape(): Record<string, unknown> | null {
  const uri = process.env.MONGODB_URI
  if (!uri) return null

  const trimmed = uri.trim()
  const quoted =
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))

  const shape: Record<string, unknown> = {
    length: uri.length,
    scheme: /^mongodb(\+srv)?:\/\//i.test(trimmed)
      ? trimmed.slice(0, trimmed.indexOf("://"))
      : "MISSING - value does not start with mongodb:// or mongodb+srv://",
    wrappedInQuotes: quoted,
    hasLeadingOrTrailingWhitespace: uri !== trimmed,
    hasInternalWhitespace: /\s/.test(trimmed),
    hasNewline: /[\r\n]/.test(uri),
  }

  const schemeEnd = trimmed.indexOf("://")
  if (schemeEnd !== -1) {
    const afterScheme = trimmed.slice(schemeEnd + 3)
    const lastAt = afterScheme.lastIndexOf("@")

    if (lastAt !== -1) {
      const userinfo = afterScheme.slice(0, lastAt)
      const firstColon = userinfo.indexOf(":")
      const password = firstColon === -1 ? "" : userinfo.slice(firstColon + 1)

      shape.usernameLength = firstColon === -1 ? userinfo.length : firstColon
      shape.passwordLength = password.length
      // The characters, not the password. This is the usual culprit.
      shape.passwordCharsNeedingEncoding = [
        ...new Set([...password].filter((c) => "@:/?#[] ".includes(c))),
      ]
      shape.passwordHasLonedPercent = /%(?![0-9A-Fa-f]{2})/.test(password)
      shape.host = afterScheme.slice(lastAt + 1).split("/")[0].split("?")[0]
    } else {
      shape.credentials = "MISSING - no user:password@ found"
      shape.host = afterScheme.split("/")[0].split("?")[0]
    }
  }

  return shape
}

/** Plain-English fix for each diagnosis. Safe to show to the site owner. */
export const DIAGNOSIS_HINTS: Record<DbDiagnosis, string> = {
  not_configured:
    "MONGODB_URI is not set in this environment. On Vercel: Settings > Environment Variables > add it for Production, then REDEPLOY. Env var changes do not apply to existing deployments.",
  auth_failed:
    "The database username or password is wrong. Check Atlas > Database Access. If the password contains symbols like @ or #, they must be percent-encoded in the URI (@ = %40), or set a letters-and-numbers password instead.",
  dns_failed:
    "The cluster hostname could not be resolved. Check the address in MONGODB_URI is spelled correctly and starts with mongodb+srv://",
  unreachable:
    "Reached the network but the cluster did not answer. In Atlas > Network Access, confirm 0.0.0.0/0 shows as Active, not Pending. Also check the cluster is not paused.",
  bad_uri:
    "MONGODB_URI is malformed and never reached the network. Usual causes: the value was pasted WITH surrounding quotes, or the password contains characters that must be percent-encoded (@ = %40, / = %2F, : = %3A, # = %23). See uriShape below for which applies.",
  no_permission:
    "Connected, but this database user cannot write. In Atlas > Database Access, give the user 'Read and write to any database'.",
  unknown: "Unrecognised database error. Check the Vercel runtime logs for the full message.",
}
