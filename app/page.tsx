import Link from "next/link"
import Reveal from "@/components/site/Reveal"
import CountUp from "@/components/site/CountUp"
import Marquee from "@/components/site/Marquee"
import ImageSlot from "@/components/site/ImageSlot"
import { Section, Eyebrow, CTA, GhostCTA } from "@/components/site/Ui"
import { SITE } from "@/lib/site"

const PILLARS = [
  {
    id: "growth",
    tag: "Growth",
    title: "Traffic that actually converts",
    body: "We run the promo accounts, the collabs and the paid placements that push new subscribers to your page every single day — then we track which of them are still paying you in month three.",
    points: ["Reddit & X promo", "TikTok / IG funnels", "Paid traffic testing"],
  },
  {
    id: "management",
    tag: "Management",
    title: "One manager who knows your name",
    body: "You get a dedicated manager, not a rotating support queue. They handle your posting calendar, your pricing, your promos, and they answer you the same day.",
    points: ["Named point of contact", "Same-day replies", "Weekly earnings review"],
  },
  {
    id: "content",
    tag: "Content",
    title: "Never stare at an empty calendar",
    body: "We send you shot lists and concepts built from what's already converting across our roster, so you shoot with a plan instead of guessing what might land.",
    points: ["Monthly shot lists", "Trend briefings", "Performance feedback"],
  },
  {
    id: "protection",
    tag: "Protection",
    title: "Your content, taken back down",
    body: "Leaked content is stolen income. We scan for reuploads and file the takedowns for you — full DMCA process handled, at no extra cost, for as long as you're with us.",
    points: ["Automated leak scanning", "DMCA filing", "Monthly removal report"],
  },
]

const PROCESS = [
  {
    step: "01",
    title: "You apply",
    body: "Five minutes, one form. Tell us where you are now and where you want to be.",
  },
  {
    step: "02",
    title: "We reply within 48 hours",
    body: "Every applicant hears back, accepted or not. If we're not the right fit we'll say so and tell you why.",
  },
  {
    step: "03",
    title: "Discovery call",
    body: "A real conversation about your goals, your boundaries and your numbers. Ask us anything — this is the call where you interview us.",
  },
  {
    step: "04",
    title: "Plain-English agreement",
    body: "One page you can actually read. Your split, your notice period and your ownership, written without legal fog.",
  },
  {
    step: "05",
    title: "Launch and scale",
    body: "Your manager builds the 90-day plan, and you get a written earnings review every week from day one.",
  },
]

const YOURS = [
  "Every photo and video you make",
  "Your account logins and payouts",
  "Your face, your name, your boundaries",
  "The right to leave with 30 days' notice",
]

const OURS = [
  "Promo, traffic and subscriber growth",
  "Chat coverage and fan retention",
  "Posting schedule and pricing",
  "Leak scanning and DMCA takedowns",
]

const FAQ_TEASER = [
  {
    q: "Do I have to show my face?",
    a: "No. A good share of our roster is faceless, and we build the strategy around that from day one.",
  },
  {
    q: "Who owns the content I make?",
    a: "You do — all of it, permanently, including after you leave. We license it to post on your behalf and nothing more.",
  },
  {
    q: "What if I want to leave?",
    a: "Thirty days' written notice, no exit fee, no clawback. We hand back every login and archive within a week.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex min-h-[92vh] items-center px-5 pt-28 pb-24 sm:px-8 md:pb-32">
        <div className="mx-auto w-full max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-4 py-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-rose" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-rose" />
              </span>
              Now accepting new creators
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="font-display display-xl mt-7 font-light text-ink">
              More money.
              <br />
              Fewer hours.
              <br />
              <span className="text-gradient font-normal italic">No surprises.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Ourii runs the marketing, the chatting, the posting schedule and the takedowns — so
              your time goes into making content instead of running a business by yourself.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <CTA href="/apply">
                Apply now <span aria-hidden="true">&rarr;</span>
              </CTA>
              <GhostCTA href="/services">See what we do</GhostCTA>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <p className="mt-8 font-mono text-[0.7rem] tracking-wide text-faint">
              Reviewed in {SITE.responseHours}h &nbsp;·&nbsp; You keep 100% ownership &nbsp;·&nbsp;
              Leave on 30 days’ notice
            </p>
          </Reveal>
        </div>

        {/* Scroll cue */}
        <div className="absolute inset-x-0 bottom-8 hidden justify-center md:flex">
          <div className="animate-float flex flex-col items-center gap-2">
            <span className="font-mono text-[0.6rem] tracking-[0.2em] text-faint uppercase">
              Scroll
            </span>
            <span className="h-10 w-px bg-linear-to-b from-rose/70 to-transparent" />
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <Section className="py-14 md:py-16">
        <Reveal>
          <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] lg:grid-cols-4">
            {SITE.stats.map((stat) => (
              <div key={stat.label} className="bg-void/40 p-7 text-center">
                <p className="font-display text-4xl md:text-5xl">
                  {stat.animate === false ? (
                    <span className="numeric">
                      {stat.prefix ?? ""}
                      {stat.value}
                      {stat.suffix}
                    </span>
                  ) : (
                    <CountUp value={stat.value} prefix={stat.prefix ?? ""} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-2.5 text-sm font-medium text-ink">{stat.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-faint">{stat.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ---------------- Marquee ---------------- */}
      <div className="relative border-y border-white/8 bg-void/30 py-6 backdrop-blur-sm">
        <Marquee
          items={[
            "Dedicated manager",
            "24/7 chat coverage",
            "DMCA takedowns",
            "Weekly earnings review",
            "Faceless friendly",
            "No lock-in contracts",
            "You own your content",
          ]}
          duration={46}
        />
      </div>

      {/* ---------------- What we do ---------------- */}
      <Section id="services">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              Four jobs we take off your plate
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Most creators stall because they’re doing five jobs at once. We take four of
              them, and leave you the one you’re actually good at.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.id} delay={i * 80}>
              <article className="glass card-hover flex h-full flex-col rounded-[var(--radius-card)] p-8">
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-rose-soft uppercase">
                  {pillar.tag}
                </span>
                <h3 className="font-display mt-4 text-2xl text-ink">{pillar.title}</h3>
                <p className="mt-3.5 leading-relaxed text-muted">{pillar.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <GhostCTA href="/services">
              Read the full breakdown <span aria-hidden="true">&rarr;</span>
            </GhostCTA>
          </div>
        </Reveal>
      </Section>

      {/* ---------------- Transparency panel (signature) ---------------- */}
      <Section>
        <div className="glass overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid md:grid-cols-2">
            <Reveal className="border-b border-white/8 p-9 md:border-r md:border-b-0 md:p-12">
              <span className="font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">
                Yours, always
              </span>
              <h3 className="font-display mt-4 text-3xl text-ink">
                What stays in your name
              </h3>
              <ul className="mt-7 space-y-4">
                {YOURS.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/50">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    </span>
                    <span className="text-ink/90">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={110} className="bg-white/2 p-9 md:p-12">
              <span className="font-mono text-[0.65rem] tracking-[0.2em] text-violet-soft uppercase">
                Ours to handle
              </span>
              <h3 className="font-display mt-4 text-3xl text-ink">What lands on our desk</h3>
              <ul className="mt-7 space-y-4">
                {OURS.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-violet/50">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                    </span>
                    <span className="text-ink/90">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="border-t border-white/8 bg-void/40 px-9 py-5 text-center md:px-12">
            <p className="text-sm text-muted">
              Every one of these lines is written into the agreement you sign. Nothing here is a
              handshake.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------- Process ---------------- */}
      <Section id="process">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>The process</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              From application to first payout
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              No mystery steps and no ghosting. Here is exactly what happens after you hit submit.
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((item, i) => (
            <Reveal key={item.step} delay={i * 70}>
              <li className="glass card-hover h-full rounded-[var(--radius-card)] p-7">
                <span className="numeric text-3xl">{item.step}</span>
                <h3 className="font-display mt-3.5 text-xl text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            </Reveal>
          ))}

          <Reveal delay={350}>
            <li className="flex h-full flex-col justify-center rounded-[var(--radius-card)] border border-rose/25 bg-linear-to-br from-rose/12 to-violet/12 p-7">
              <h3 className="font-display text-xl text-ink">Ready when you are</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                The form takes about five minutes. You’ll hear back either way.
              </p>
              <CTA href="/apply" className="mt-5 self-start px-6 py-3 text-sm">
                Start your application
              </CTA>
            </li>
          </Reveal>
        </ol>
      </Section>

      {/* ---------------- Proof ---------------- */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Creators we work with</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              Real people, real numbers
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Names and photos are shared only with permission. Everyone below signed off on being
              here.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              slot: "creator-1.jpg",
              label: "Creator portrait 1",
              quote:
                "I stopped answering messages at 2am and my earnings still went up. That was the whole reason I signed.",
              name: "Creator name",
              detail: "With Ourii since 2024",
            },
            {
              slot: "creator-2.jpg",
              label: "Creator portrait 2",
              quote:
                "They found forty reuploads in my first month and had most of them pulled before I'd even seen them.",
              name: "Creator name",
              detail: "Faceless creator",
            },
            {
              slot: "creator-3.jpg",
              label: "Creator portrait 3",
              quote:
                "My manager sends a number every Friday. First agency I've been with where I always know where I stand.",
              name: "Creator name",
              detail: "With Ourii since 2023",
            },
          ].map((card, i) => (
            <Reveal key={card.slot} delay={i * 90}>
              <figure className="glass card-hover h-full overflow-hidden rounded-[var(--radius-card)]">
                <ImageSlot
                  label={card.label}
                  hint="Headshot or on-brand portrait. Get written permission before publishing."
                  size="800 x 1000"
                  filename={card.slot}
                  aspect="aspect-4/5"
                  className="rounded-none border-0 border-b border-white/8"
                />
                <div className="p-7">
                  <blockquote className="leading-relaxed text-ink/90">
                    &ldquo;{card.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-white/8 pt-4">
                    <p className="text-sm font-medium text-ink">{card.name}</p>
                    <p className="font-mono text-[0.65rem] tracking-wide text-faint">
                      {card.detail}
                    </p>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center font-mono text-[0.7rem] text-faint">
            Replace the placeholder quotes and names above with real, approved testimonials before
            launch.
          </p>
        </Reveal>
      </Section>

      {/* ---------------- FAQ teaser ---------------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <Eyebrow>Straight answers</Eyebrow>
              <h2 className="font-display display-md mt-5 font-light text-ink">
                The questions everyone asks before they sign
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                If you’ve been burned by an agency before, these are probably the three things
                on your mind.
              </p>
              <GhostCTA href="/faq" className="mt-7">
                All questions <span aria-hidden="true">&rarr;</span>
              </GhostCTA>
            </div>
          </Reveal>

          <div className="space-y-4">
            {FAQ_TEASER.map((item, i) => (
              <Reveal key={item.q} delay={i * 80}>
                <div className="glass rounded-[var(--radius-card)] p-7">
                  <h3 className="font-display text-xl text-ink">{item.q}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{item.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------- Final CTA ---------------- */}
      <Section className="pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 px-7 py-16 text-center md:px-16 md:py-24">
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,61,139,0.18), transparent 70%)," +
                  "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(139,92,246,0.16), transparent 70%)",
              }}
            />
            <Eyebrow>
              <span className="sr-only">Section: </span>Next step
            </Eyebrow>
            <h2 className="font-display display-lg mx-auto mt-5 max-w-2xl font-light text-ink">
              Let’s find out if we’re a fit
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Five minutes to apply. A real answer within {SITE.responseHours} hours, whether
              it’s a yes or a no.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <CTA href="/apply">
                Apply now <span aria-hidden="true">&rarr;</span>
              </CTA>
              <Link
                href={`mailto:${SITE.email}`}
                className="font-mono text-sm text-muted transition-colors hover:text-rose-soft"
              >
                or email {SITE.email}
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
