/**
 * Single source of truth for the details that change most often.
 * Edit here and every page updates - nothing else is hardcoded.
 *
 * The numbers in `stats` drive the animated counters on the homepage. Set them
 * to figures you can actually stand behind: a specific, defensible number is
 * far more persuasive to a cautious applicant than a big vague one.
 */

export interface SiteStat {
  value: number
  /** Rendered before the number, e.g. "$". */
  prefix?: string
  /** Rendered after the number, e.g. "M+". */
  suffix?: string
  label: string
  note: string
  /** Set false for values that are idioms rather than quantities, e.g. 24/7. */
  animate?: boolean
}

const stats: SiteStat[] = [
  {
    value: 10,
    prefix: "$",
    suffix: "M+",
    label: "Earned by our creators",
    note: "Gross creator earnings since 2020",
  },
  {
    value: 5,
    suffix: " yrs",
    label: "In the industry",
    note: "Managing creator accounts since 2020",
  },
  {
    value: 24,
    suffix: "/7",
    animate: false,
    label: "Chat coverage",
    note: "Your inbox is never left cold",
  },
  {
    value: 48,
    suffix: " hrs",
    label: "Application response",
    note: "Every applicant hears back either way",
  },
]

export interface SocialLink {
  label: string
  short: string
  href: string
}

const socials: SocialLink[] = [
  { label: "Instagram", short: "IG", href: "https://instagram.com/" },
  { label: "X", short: "X", href: "https://x.com/" },
  { label: "Telegram", short: "TG", href: "https://telegram.org/" },
]

export const SITE = {
  name: "Ourii",
  tagline: "The agency that achieves greatness",
  description:
    "Ourii is a creator management agency. Dedicated managers, plain-English contracts, and growth you can audit. Applications reviewed within 48 hours.",
  url: "https://ourii.vercel.app",

  email: "hello@ourii.com",

  socials,

  /** Response time promised on the apply page and in the footer. */
  responseHours: 48,

  stats,
}
