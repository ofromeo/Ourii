import Link from "next/link"
import { SITE } from "@/lib/site"

const COLUMNS = [
  {
    title: "Agency",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "What we do" },
      { href: "/about", label: "About us" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services#growth", label: "Growth & marketing" },
      { href: "/services#management", label: "Account management" },
      { href: "/services#content", label: "Content strategy" },
      { href: "/services#protection", label: "Content protection" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/8 bg-void/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-linear-to-br from-rose to-violet" />
                <span className="font-display relative text-[0.95rem] font-semibold text-white">
                  O
                </span>
              </span>
              <span className="font-display text-xl text-ink">Ourii</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A creator management agency built on plain contracts, dedicated managers, and
              growth you can actually audit.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:border-rose/50 hover:text-rose-soft"
                >
                  <span className="font-mono text-[0.6rem] tracking-wider">{s.short}</span>
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[0.65rem] tracking-[0.2em] text-faint uppercase">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-mono text-[0.65rem] tracking-[0.2em] text-faint uppercase">
              Get started
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Applications are reviewed within 48 hours.
            </p>
            <Link
              href="/apply"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose to-violet px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
            >
              Apply now
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 block font-mono text-xs text-muted transition-colors hover:text-rose-soft"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="rule my-10" />

        <div className="flex flex-col gap-4 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition-colors hover:text-muted">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-muted">
              Terms
            </Link>
            <span>Applicants must be 18 or older.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
