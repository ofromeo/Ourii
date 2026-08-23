import type { Metadata } from "next"
import Reveal from "@/components/site/Reveal"
import ImageSlot from "@/components/site/ImageSlot"
import { Section, Eyebrow, CTA, GhostCTA } from "@/components/site/Ui"

export const metadata: Metadata = {
  title: "About us",
  description:
    "Who Ourii is, what we're building, and the rules we hold ourselves to. A creator management agency built on plain contracts and dedicated managers.",
}

const PRINCIPLES = [
  {
    title: "The contract fits on one page",
    body: "If a term needs a lawyer to decode, it doesn't belong in an agreement with a creator. Ours is plain English, and we walk you through every line before you sign anything.",
  },
  {
    title: "Your boundaries are written down",
    body: "What you will and won't make goes into the agreement, in your words. Nobody on our team gets to renegotiate that later, and nobody will try.",
  },
  {
    title: "No lock-in",
    body: "Thirty days' notice and you're out, with every login and archive handed back. An agency that has to trap people isn't earning its cut.",
  },
  {
    title: "Numbers you can check",
    body: "You keep access to your own dashboards. Our weekly report tells you what we did and what it earned — you should never have to take our word for it.",
  },
]

const GOALS = [
  {
    horizon: "This year",
    title: "Full anti-piracy coverage for every creator",
    body: "Automated leak scanning and same-week DMCA filing included as standard, not sold as an upgrade.",
  },
  {
    horizon: "Next 2 years",
    title: "Move creators off rented platforms",
    body: "Owned mailing lists and direct storefronts, so an algorithm change or a ban can't erase an income overnight.",
  },
  {
    horizon: "Long term",
    title: "Make our terms the floor, not the exception",
    body: "Publishing our standard agreement openly so creators everywhere have something concrete to compare their own contract against.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 pt-36 pb-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>
                <span className="sr-only">Section: </span>About us
              </Eyebrow>
              <h1 className="font-display display-xl mt-5 font-light text-ink">
                We built the agency
                <br />
                <span className="text-gradient font-normal italic">we wished existed</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                Ourii started because too many talented creators were signing deals they
                didn’t understand with people who wouldn’t answer the phone. We thought
                that was a low bar to clear.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <ImageSlot
              label="Team or workspace photo"
              src="/images/owner.jpg"
              alt="The Ourii team at work"
              hint="Your team at work, your office, or a clean brand shot. Something that shows real people."
              size="1200 x 1000"
              filename="about-team.jpg"
              aspect="aspect-6/5"
              priority
            />
          </Reveal>

          <Reveal delay={110}>
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="font-display display-md mt-5 font-light text-ink">
                Five years, one stubborn idea
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                <p>
                  We started managing creator accounts in 2020, back when &ldquo;agency&rdquo;
                  mostly meant one person with a spreadsheet and a promise. We learned the work the
                  slow way: what actually drives subscribers, what retains them, and how much of a
                  creator’s day gets eaten by things that aren’t creating.
                </p>
                <p>
                  The pattern was always the same. The creators who burned out weren’t the
                  ones short on talent — they were the ones doing marketing, customer service,
                  scheduling and legal admin alone at midnight.
                </p>
                <p className="text-ink/90">
                  So we built the version of this business we’d want to sign with: one named
                  manager, a contract you can read in a single sitting, and numbers reported to you
                  every week whether they’re good or bad.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Principles */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>What we hold to</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              Four rules we don’t bend
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              These aren’t values on a wall. Each one is a clause in the agreement you sign.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <article className="glass card-hover h-full rounded-[var(--radius-card)] p-8">
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-3.5 leading-relaxed text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Goals */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Where we’re going</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              What we’re building next
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We’d rather publish our goals and be held to them than keep them vague.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-4">
          {GOALS.map((goal, i) => (
            <Reveal key={goal.title} delay={i * 90}>
              <article className="glass card-hover grid gap-5 rounded-[var(--radius-card)] p-8 md:grid-cols-[auto_1fr] md:gap-10">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] whitespace-nowrap text-gold uppercase md:pt-1.5">
                  {goal.horizon}
                </p>
                <div>
                  <h3 className="font-display text-2xl text-ink">{goal.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{goal.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>The team</Eyebrow>
            <h2 className="font-display display-lg mt-5 font-light text-ink">
              The people you’ll actually talk to
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Not a support inbox. Real names, real faces, and you’ll know which one is yours
              before you sign.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: "/images/golfing.jpg", role: "Founder", name: "Isaiah" },
            { src: "/images/HOG.png", role: "Head of growth", name: "Cairo" },
            { src: "/images/CM.png", role: "Creator manager", name: "Trey" },
          ].map((member, i) => (
            <Reveal key={member.src} delay={i * 90}>
              <div className="glass card-hover overflow-hidden rounded-[var(--radius-card)]">
                <ImageSlot
                  label={`${member.role} portrait`}
                  src={member.src}
                  alt={`${member.name}, ${member.role} at Ourii`}
                  hint="Clean headshot against a plain background works best."
                  size="800 x 800"
                  filename={member.src}
                  aspect="aspect-square"
                  className="rounded-none border-0 border-b border-white/8"
                />
                <div className="p-6">
                  <p className="font-display text-xl text-ink">{member.name}</p>
                  <p className="mt-1 font-mono text-[0.65rem] tracking-[0.18em] text-rose-soft uppercase">
                    {member.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 font-mono text-[0.7rem] text-faint">
            Swap the placeholder names and roles above for your real team before launch.
          </p>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section className="pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 px-7 py-16 text-center md:px-16">
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(139,92,246,0.18), transparent 70%)",
              }}
            />
            <h2 className="font-display display-md mx-auto max-w-2xl font-light text-ink">
              Still deciding? Ask us anything first.
            </h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <CTA href="/apply">
                Apply now <span aria-hidden="true">&rarr;</span>
              </CTA>
              <GhostCTA href="/faq">Read the FAQ</GhostCTA>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
