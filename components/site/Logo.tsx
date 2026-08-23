/**
 * Ourii logo.
 *
 * The mark is an orbit ring (the "O") around a four-point star — the tittle
 * borrowed from the double "i" in Ourii, which also ties the identity to the
 * starfield running behind every page.
 *
 * Rendered as inline SVG rather than an <img> so it inherits crispness at any
 * size and never flashes in late. Gradient IDs are suffixed per instance
 * because duplicate IDs in one document make every copy after the first pick
 * up the wrong gradient.
 */

export function LogoMark({
  size = 32,
  plate = false,
  idSuffix = "nav",
  className = "",
}: {
  /** Rendered width/height in px. */
  size?: number
  /** Draw the dark rounded plate behind the ring (used for app icons). */
  plate?: boolean
  /** Unique per instance to avoid gradient ID collisions. */
  idSuffix?: string
  className?: string
}) {
  const gradientId = `ourii-ring-${idSuffix}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3D8B" />
          <stop offset="55%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      {plate && <rect width="64" height="64" rx="15" fill="#0B0E20" />}

      <circle cx="32" cy="32" r="19" fill="none" stroke={`url(#${gradientId})`} strokeWidth="6.5" />

      <path
        d="M32 21.5c1.55 6.1 4.4 8.95 10.5 10.5-6.1 1.55-8.95 4.4-10.5 10.5-1.55-6.1-4.4-8.95-10.5-10.5 6.1-1.55 8.95-4.4 10.5-10.5Z"
        fill="#F7C873"
      />
    </svg>
  )
}

/** Mark plus wordmark, for the nav and footer. */
export default function Logo({
  size = 30,
  idSuffix = "nav",
  className = "",
}: {
  size?: number
  idSuffix?: string
  className?: string
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} idSuffix={idSuffix} />
      <span
        className="font-display text-ink"
        style={{ fontSize: size * 0.72, letterSpacing: "-0.02em" }}
      >
        Ourii
      </span>
    </span>
  )
}
