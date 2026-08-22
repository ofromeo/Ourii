import Link from "next/link"

/** Standard page band. Keeps vertical rhythm consistent across every route. */
export function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`relative px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-2.5">
      <span className="inline-block h-px w-7 bg-rose/70" />
      {children}
    </p>
  )
}

/** Primary gradient button. Renders an <a> for hashes, a <Link> otherwise. */
export function CTA({
  href,
  children,
  className = "",
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const inner = (
    <>
      <span className="absolute inset-0 bg-linear-to-r from-rose to-violet" />
      <span className="absolute inset-0 translate-y-full bg-linear-to-r from-violet to-rose transition-transform duration-400 group-hover:translate-y-0" />
      <span className="relative flex items-center gap-2">{children}</span>
    </>
  )

  const classes = `group relative inline-flex items-center overflow-hidden rounded-full px-7 py-3.5 font-medium text-white transition-transform hover:scale-[1.03] ${className}`

  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  )
}

/** Secondary outline button. */
export function GhostCTA({
  href,
  children,
  className = "",
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full border border-white/16 px-7 py-3.5 font-medium text-ink transition-all hover:border-white/32 hover:bg-white/6 ${className}`}
    >
      {children}
    </Link>
  )
}

/** Small pill used for tags and category chips. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/12 bg-white/4 px-3 py-1 font-mono text-[0.65rem] tracking-wider text-muted uppercase">
      {children}
    </span>
  )
}
