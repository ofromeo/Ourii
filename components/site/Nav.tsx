"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "What we do" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
]

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close the mobile sheet on navigation.
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll while the sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  // Escape closes the sheet.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-rose focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
          scrolled
            ? "border-b border-white/8 bg-void/78 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8"
          aria-label="Main"
        >
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-linear-to-br from-rose to-violet opacity-90 transition group-hover:opacity-100" />
              <span className="absolute inset-0 rounded-full bg-linear-to-br from-rose to-violet opacity-40 blur-md transition group-hover:opacity-70" />
              <span className="font-display relative text-[0.95rem] font-semibold text-white">
                O
              </span>
            </span>
            <span className="font-display text-xl tracking-tight text-ink">Ourii</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-px bg-linear-to-r from-transparent via-rose to-transparent" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/apply"
              className="group relative hidden overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              <span className="absolute inset-0 bg-linear-to-r from-rose to-violet" />
              <span className="absolute inset-0 translate-y-full bg-linear-to-r from-violet to-rose transition-transform duration-400 group-hover:translate-y-0" />
              <span className="relative">Apply now</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-ink transition-colors hover:bg-white/6 md:hidden"
            >
              <span className="relative block h-3.5 w-4.5">
                <span
                  className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${
                    open ? "top-1.75 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute top-1.75 left-0 block h-px w-full bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${
                    open ? "top-1.75 -rotate-45" : "top-3.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-void/85 backdrop-blur-md transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-0 top-18 mx-4 rounded-3xl border border-white/10 bg-deep/95 p-6 transition-all duration-300 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <ul className="space-y-1">
            {LINKS.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg text-ink transition-colors hover:bg-white/6"
                >
                  {link.label}
                  <span className="font-mono text-[0.65rem] text-faint">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/apply"
            className="mt-5 flex items-center justify-center rounded-full bg-linear-to-r from-rose to-violet px-6 py-3.5 font-medium text-white"
          >
            Apply now
          </Link>
        </div>
      </div>
    </>
  )
}
