import type { Metadata } from "next"
import Reveal from "@/components/site/Reveal"
import ImageSlot from "@/components/site/ImageSlot"
import { Section, Eyebrow, CTA, GhostCTA, Chip } from "@/components/site/Ui"

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Growth and marketing, account management, content strategy and DMCA protection — the four jobs Ourii takes off a creator's plate.",
}

interface Service {
  id: string
  tag: string
  title: string
  lead: string
  body: string[]
  deliverables: string[]
  image: { label: string
    hint: string
    filename: string
    /** Set this to show a real photo. Path is relative to /public. */
    src?: string
    alt?: string
    /** Use "contain" for screenshots so nothing gets cropped off. */
    fit?: "cover" | "contain" }
}



const SERVICES: Service[] = [
  {
    id: "growth",
    tag: "01 — Growth & marketing",
    title: "New subscribers, every day, from sources we can name",
    lead: "Traffic is the whole game. The difference between a page that stalls and one that compounds is whether new people find it while you sleep.",
    body: [
      "We run promo accounts across Reddit, X and short-form video, place you in collabs with creators whose audience overlaps yours, and test paid traffic on the funnels that are already converting.",
      "Every channel gets tracked separately. When we tell you a source is working, we can show you which subscribers came from it and how many were still paying ninety days later — because cheap subscribers who churn in a week are worse than none.",
    ],
    deliverables: [
      "Promo account management",
      "Creator collabs",
      "Paid traffic tests",
      "Source-level retention reporting",
    ],
    image: {
      label: "Growth dashboard or analytics",
      hint: "A screenshot of real (anonymised) growth data, or a clean brand graphic.",
      filename: "proof.png",
      src: "/images/proof.png",
      alt: "Creator earnings statement showing 30-day growth",
      fit: "contain",
    },
  },
  {
    id: "management",
    tag: "02 — Account management",
    title: "A manager who knows your name and answers the same day",
    lead: "You get one named person, not a rotating queue. They learn your page, your voice and your limits, and they own your results.",
    body: [
      "Your manager runs the posting calendar, sets and tests pricing, plans promos around your schedule, and coordinates the chat team that keeps your inbox warm around the clock.",
      "Every Friday you get a written review: what went out, what it earned, what we're changing next week and why. If a number went down, that's in the report too — you should never learn about a bad week from your own dashboard first.",
    ],
    deliverables: [
      "One named manager",
      "24/7 chat coverage",
      "Pricing & promo testing",
      "Weekly written earnings review",
    ],
    image: {
      label: "Manager at work",
      hint: "Someone from your team working, or a clean workspace shot.",
      filename: "service-management.jpg",
      src: "/images/slide33.jpg",
      alt: "Creator earnings statement showing 30-day growth",
      fit: "contain",
    },
  },
  {
    id: "content",
    tag: "03 — Content strategy",
    title: "Shoot with a plan instead of guessing",
    lead: "The hardest part of this job isn't shooting. It's deciding what to shoot, over and over, forever.",
    body: [
      "Every month you get a shot list built from what's actually converting across our roster: concepts, formats, lengths and hooks, adapted to what you're comfortable making and how much time you have.",
      "After it goes out, we tell you which pieces performed and why. Over a few months that turns into a real read on your own audience — the kind of instinct that's hard to build alone when you're only seeing your own numbers.",
    ],
    deliverables: [
      "Monthly shot lists",
      "Trend briefings",
      "Post-performance feedback",
      "Boundary-matched concepts only",
    ],
    image: {
      label: "Content planning or shoot",
      hint: "A behind-the-scenes shot, a planning board, or a content calendar.",
      filename: "service-content.jpg",
      src: "/images/slide20.jpg",
      alt: "Creator earnings statement showing 30-day growth",
      fit: "contain",
    },
  },
  {
    id: "protection",
    tag: "04 — Content protection",
    title: "Leaked content is stolen income. We take it back down.",
    lead: "Reuploads cost creators real money every month, and chasing them is miserable, technical work. We do it so you don't have to look.",
    body: [
      "We scan for reuploads of your content across leak sites, forums and file hosts, and file the DMCA takedowns on your behalf — the full process, including follow-ups when a host ignores the first notice.",
      "You get a monthly report listing what was found and what came down. It's included for every creator we sign, not sold as an upgrade, because a service that only protects the people who can afford extra isn't protection.",
    ],
    deliverables: [
      "Automated leak scanning",
      "Full DMCA filing & follow-up",
      "Monthly removal report",
      "Included as standard",
    ],
    image: {
      label: "Protection or security visual",
      hint: "An abstract brand graphic works well here — this section doesn't need a photo of a person.",
      filename: "service-protection.jpg",
      src: "/images/slide12.jpg",
      alt: "Creator earnings statement showing 30-day growth",
      fit: "contain",
    },
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 pt-36 pb-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>
                <span className="sr-only">Section: </span>What we do
              </Eyebrow>
              <h1 className="font-display display-xl mt-5 font-light text-ink">
                You make the content.
                <br />
                <span className="text-gradient font-normal italic">We run the business.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                Four services, included together. We don’t sell tiers, because a creator who
                can’t afford the anti-piracy add-on is exactly the creator who needs it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {SERVICES.map((service) => (
                <a key={service.id} href={`#${service.id}`}>
                  <Chip>{service.tag.split("— ")[1]}</Chip>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service blocks */}
      {SERVICES.map((service, i) => (
        <Section key={service.id} id={service.id}>
          <div
            className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <Reveal>
              <ImageSlot
                label={service.image.label}
                hint={service.image.hint}
                size="1200 x 1000"
                filename={service.image.filename}
                src={service.image.src}
                alt={service.image.alt}
                aspect="aspect-6/5"
              />
            </Reveal>

            <Reveal delay={110}>
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-rose-soft uppercase">
                  {service.tag}
                </p>
                <h2 className="font-display display-md mt-5 font-light text-ink">
                  {service.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/85">{service.lead}</p>

                <div className="mt-5 space-y-4 leading-relaxed text-muted">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>

                <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-ink/90">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>
      ))}

      {/* Pricing honesty */}
      <Section>
        <Reveal>
          <div className="glass rounded-[var(--radius-card)] p-9 md:p-14">
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
              <div>
                <Eyebrow>How we get paid</Eyebrow>
                <h2 className="font-display display-md mt-5 font-light text-ink">
                  A percentage, and nothing else
                </h2>
              </div>
              <div className="space-y-4 leading-relaxed text-muted">
                <p>
                  We take an agreed percentage of what you earn while you’re with us. No
                  signing fee, no monthly retainer, no charge for anti-piracy, and no deductions
                  you haven’t seen written down before you sign.
                </p>
                <p>
                  The exact split depends on where you’re starting and how much of the work
                  you want to hand over. We’ll give you a specific number on the call, before
                  any paperwork, and it won’t move afterwards.
                </p>
                <p className="text-ink/90">
                  If we can’t make you more than our cut is worth, you shouldn’t sign
                  with us — and we’ll tell you that ourselves.
                </p>
              </div>
            </div>
          </div>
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
                  "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,61,139,0.18), transparent 70%)",
              }}
            />
            <h2 className="font-display display-md mx-auto max-w-2xl font-light text-ink">
              See what this looks like on your page
            </h2>
            <p className="mx-auto mt-5 max-w-lg leading-relaxed text-muted">
              Apply, and we’ll come to the call with a specific read on your account — not a
              generic pitch.
            </p>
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
