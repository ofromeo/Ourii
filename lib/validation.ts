/**
 * Application form schema.
 *
 * Defined once here and consumed by both the client form and the API route, so
 * the two can never drift apart. Server-side validation is the one that counts
 * - the client checks are only there to give fast feedback.
 */

export interface FieldDef {
  name: string
  label: string
  type: "text" | "email" | "tel" | "select" | "textarea"
  required: boolean
  placeholder?: string
  options?: string[]
  maxLength?: number
  /** Renders full width in the two-column grid. */
  wide?: boolean
  help?: string
}

export const STEPS: { title: string; blurb: string; fields: FieldDef[] }[] = [
  {
    title: "About you",
    blurb: "The basics, so we know who we're talking to.",
    fields: [
      {
        name: "fullName",
        label: "Full name",
        type: "text",
        required: true,
        placeholder: "Jordan Rivera",
        maxLength: 100,
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        placeholder: "you@email.com",
        maxLength: 160,
        help: "This is where we send our decision.",
      },
      {
        name: "phone",
        label: "Phone",
        type: "tel",
        required: false,
        placeholder: "+1 555 000 0000",
        maxLength: 32,
        help: "Optional. Only used if you'd rather talk than type.",
      },
      {
        name: "age",
        label: "Age",
        type: "select",
        required: true,
        options: ["18-20", "21-24", "25-29", "30-34", "35+"],
        help: "You must be 18 or older to apply.",
      },
      {
        name: "country",
        label: "Country",
        type: "text",
        required: true,
        placeholder: "United States",
        maxLength: 80,
      },
    ],
  },
  {
    title: "Your platforms",
    blurb: "Where you already are. Blank is fine if you're starting fresh.",
    fields: [
      {
        name: "instagram",
        label: "Instagram",
        type: "text",
        required: false,
        placeholder: "@yourhandle",
        maxLength: 80,
      },
      {
        name: "tiktok",
        label: "TikTok",
        type: "text",
        required: false,
        placeholder: "@yourhandle",
        maxLength: 80,
      },
      {
        name: "twitter",
        label: "X / Twitter",
        type: "text",
        required: false,
        placeholder: "@yourhandle",
        maxLength: 80,
      },
      {
        name: "existingPlatform",
        label: "Do you already have a paid page?",
        type: "select",
        required: true,
        options: [
          "No, I'm starting from scratch",
          "Yes, less than 3 months old",
          "Yes, 3-12 months old",
          "Yes, over a year old",
        ],
      },
      {
        name: "currentEarnings",
        label: "Current monthly earnings",
        type: "select",
        required: true,
        options: ["$0 - just starting", "Under $1k", "$1k - $5k", "$5k - $20k", "$20k+"],
        help: "Honest answers get better advice. There's no wrong number.",
      },
    ],
  },
  {
    title: "How you work",
    blurb: "This tells us whether we're the right fit for each other.",
    fields: [
      {
        name: "hoursPerWeek",
        label: "Hours a week you can commit",
        type: "select",
        required: true,
        options: ["Under 10", "10 - 20", "20 - 35", "Full time"],
      },
      {
        name: "showsFace",
        label: "Are you willing to show your face?",
        type: "select",
        required: true,
        options: ["Yes", "No, faceless only", "Undecided"],
        help: "Faceless creators do well with us. This just shapes the strategy.",
      },
      {
        name: "contentComfort",
        label: "Content you're comfortable making",
        type: "select",
        required: true,
        options: [
          "Non-explicit only",
          "Suggestive",
          "Explicit solo",
          "Prefer to discuss privately",
        ],
        help: "Your boundaries go in your contract. We never push past them.",
      },
      {
        name: "referral",
        label: "How did you find us?",
        type: "select",
        required: true,
        options: ["Instagram", "TikTok", "X / Twitter", "Referred by a creator", "Google", "Other"],
      },
      {
        name: "about",
        label: "Anything else we should know?",
        type: "textarea",
        required: false,
        placeholder:
          "Your goals, what you want from a manager, questions you want answered before you sign...",
        maxLength: 1500,
        wide: true,
      },
    ],
  },
]

export const ALL_FIELDS: FieldDef[] = STEPS.flatMap((s) => s.fields)

export type FormValues = Record<string, string>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Validates a payload against the schema.
 * Returns a map of field name -> error message. Empty map means valid.
 */
export function validate(values: FormValues): Record<string, string> {
  const errors: Record<string, string> = {}

  for (const field of ALL_FIELDS) {
    const raw = values[field.name]
    const value = typeof raw === "string" ? raw.trim() : ""

    if (field.required && !value) {
      // Labels phrased as questions can't take "... is required" without
      // reading like broken English.
      errors[field.name] = field.label.trim().endsWith("?")
        ? field.type === "select"
          ? "Please choose an answer"
          : "Please answer this"
        : `${field.label} is required`
      continue
    }

    if (!value) continue

    if (field.maxLength && value.length > field.maxLength) {
      errors[field.name] = `Keep this under ${field.maxLength} characters`
      continue
    }

    if (field.type === "email" && !EMAIL_RE.test(value)) {
      errors[field.name] = "Enter a valid email address"
      continue
    }

    // A select must contain one of its own options - stops a crafted request
    // writing arbitrary values into the database.
    if (field.type === "select" && field.options && !field.options.includes(value)) {
      errors[field.name] = `Choose one of the listed options`
    }
  }

  return errors
}

/** Field names that must never be written to the database. */
export const HONEYPOT_FIELD = "company_website"
