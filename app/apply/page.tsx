import type { Metadata } from "next"
import ApplyForm from "@/components/site/ApplyForm"
import Reveal from "@/components/site/Reveal"
import { Eyebrow } from "@/components/site/Ui"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to join Ourii. Five minutes, and a real answer within 48 hours whether it's a yes or a no.",
}

const ASSURANCES = [
  {
    title: "You'll hear back either way",
    body: "Every application gets a written reply within 48 hours. No silent rejections.",
  },
  {
    title: "Nothing is binding",
    body: "Applying doesn't commit you to anything. The next step is a call where you interview us.",
  },
  {
    title: "Your answers stay with us",
    body: "Only our review team sees this. We never sell or share your details.",
  },
]

export default function ApplyPage() {
  return (
    <div className="px-5 pt-32 pb-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>
              <span className="sr-only">Section: </span>Application
            </Eyebrow>
            <h1 className="font-display display-lg mt-5 font-light text-ink">
              Tell us where you’re starting from
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              About five minutes. Answer honestly — we’d rather turn down a good fit than sign
              a bad one, and a real answer gets you better advice either way.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <Reveal>
            <ApplyForm />
          </Reveal>

          <Reveal delay={120}>
            <aside className="space-y-4 lg:sticky lg:top-28">
              {ASSURANCES.map((item) => (
                <div key={item.title} className="glass rounded-[var(--radius-card)] p-6">
                  <h2 className="font-display text-lg text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}

              <div className="rounded-[var(--radius-card)] border border-rose/22 bg-linear-to-br from-rose/10 to-violet/10 p-6">
                <h2 className="font-display text-lg text-ink">Questions first?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Plenty of people want answers before they hand over any details. That’s
                  fair.
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-3 inline-block font-mono text-xs text-rose-soft transition-colors hover:text-ink"
                >
                  {SITE.email}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
