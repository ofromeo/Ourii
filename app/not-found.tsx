import Link from "next/link"
import { CTA } from "@/components/site/Ui"

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 text-center">
      <div>
        <p className="numeric text-6xl">404</p>
        <h1 className="font-display display-md mt-5 font-light text-ink">
          Nothing out here but stars
        </h1>
        <p className="mx-auto mt-4 max-w-sm leading-relaxed text-muted">
          That page doesn’t exist. It may have moved, or the link may have a typo in it.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <CTA href="/">Back to home</CTA>
          <Link
            href="/apply"
            className="font-mono text-sm text-muted transition-colors hover:text-rose-soft"
          >
            or apply now
          </Link>
        </div>
      </div>
    </div>
  )
}
