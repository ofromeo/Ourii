import type { Metadata } from "next"
import Reveal from "@/components/site/Reveal"
import { Section, Eyebrow, CTA, GhostCTA } from "@/components/site/Ui"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about contracts, ownership, privacy, pay and leaving — the questions creators ask before signing with an agency.",
}

const GROUPS: { topic: string; items: { q: string; a: string }[] }[] = [
  {
    topic: "Before you sign",
    items: [
      {
        q: "Do I have to show my face?",
        a: "No. A large share of our roster is faceless, and we plan the strategy around that from day one — different formats, different promo channels, different pricing. Nobody will pressure you to change your mind later.",
      },
      {
        q: "What's the split, exactly?",
        a: "It's a percentage of what you earn while you're with us, and the exact figure depends on where you're starting and how much you want us to take on. You'll get a specific number on the call before any paperwork, and it doesn't change after you sign.",
      },
      {
        q: "Are there any fees on top?",
        a: "No signing fee, no monthly retainer, no charge for anti-piracy, and no deductions that weren't written down before you signed. If a cost isn't in the agreement, it doesn't exist.",
      },
      {
        q: "Do I have to be experienced?",
        a: "No. We take on creators starting from zero as well as people already earning well. Starting from scratch just means the first ninety days look different — more setup, more testing, slower revenue.",
      },
    ],
  },
  {
    topic: "Ownership and control",
    items: [
      {
        q: "Who owns the content I make?",
        a: "You do — all of it, permanently, including everything made while you're with us and everything after you leave. You license us the right to post it on your behalf, and nothing more than that.",
      },
      {
        q: "Do you get my logins?",
        a: "We need access to run your accounts, but payouts stay in your name and go to your bank. You keep your own access at all times and can revoke ours whenever you want.",
      },
      {
        q: "Can you make me post something I'm not comfortable with?",
        a: "No. Your boundaries are written into the agreement in your own words, and no one on our team can renegotiate them. If a concept crosses a line you set, it doesn't get suggested.",
      },
      {
        q: "Who talks to my fans?",
        a: "Our chat team, in your voice, following a guide we build with you. You can read any conversation at any time, and you can take chatting back in-house whenever you like.",
      },
    ],
  },
  {
    topic: "Privacy and safety",
    items: [
      {
        q: "Will you use my real name anywhere?",
        a: "Only where the law requires it for payments and contracts. Your legal identity is never published, never given to fans, and never shared with anyone outside the small team that handles your account.",
      },
      {
        q: "What happens to my application if you say no?",
        a: `We keep it for six months in case something changes, then delete it. Email ${SITE.email} at any point and we'll delete it sooner — no questions asked.`,
      },
      {
        q: "What do you do about leaks?",
        a: "We scan for reuploads across leak sites, forums and file hosts, then file the DMCA takedowns for you and chase the hosts that ignore the first notice. You get a monthly report of what was found and what came down.",
      },
    ],
  },
  {
    topic: "Working together",
    items: [
      {
        q: "How much time will this take me?",
        a: "Most of our creators spend their time shooting and little else. Expect a weekly check-in with your manager and a monthly planning call. Everything else — scheduling, promo, chatting, takedowns — is on us.",
      },
      {
        q: "How fast will I see results?",
        a: "It depends on where you're starting. Established pages usually see movement inside the first month. From zero, the first ninety days are mostly building and testing, and we'd rather tell you that now than promise you a number we can't hit.",
      },
      {
        q: "What if I want to leave?",
        a: "Thirty days' written notice, no exit fee and no clawback on what you've already earned. We hand back every login and content archive within a week of your last day.",
      },
      {
        q: "What if it isn't working?",
        a: "Then we say so. If after ninety days we don't think we're adding more than our cut is worth, we'll tell you directly and help you exit cleanly rather than quietly collecting a percentage.",
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <section className="px-5 pt-36 pb-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>
                <span className="sr-only">Section: </span>Questions
              </Eyebrow>
              <h1 className="font-display display-xl mt-5 font-light text-ink">
                Ask the awkward
                <br />
                <span className="text-gradient font-normal italic">questions first</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                These are the things people actually want to know before they sign with an agency,
                answered plainly. If yours isn’t here, email us and we’ll answer it
                directly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="space-y-14">
          {GROUPS.map((group, gi) => (
            <div key={group.topic}>
              <Reveal>
                <h2 className="font-mono text-[0.7rem] tracking-[0.22em] text-gold uppercase">
                  {group.topic}
                </h2>
              </Reveal>

              <div className="mt-6 space-y-3">
                {group.items.map((item, i) => (
                  <Reveal key={item.q} delay={Math.min(i * 60, 240)}>
                    <details className="glass group rounded-[var(--radius-card)] transition-colors open:bg-white/6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-6 [&::-webkit-details-marker]:hidden">
                        <h3 className="font-display text-lg text-ink md:text-xl">{item.q}</h3>
                        <span
                          aria-hidden="true"
                          className="relative mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-open:border-rose/60"
                        >
                          <span className="absolute h-px w-2.5 bg-current text-muted transition-colors group-open:text-rose-soft" />
                          <span className="absolute h-2.5 w-px bg-current text-muted transition-all duration-300 group-open:rotate-90 group-open:opacity-0" />
                        </span>
                      </summary>
                      <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>

              {gi < GROUPS.length - 1 && <div className="rule mt-14" />}
            </div>
          ))}
        </div>
      </Section>

      <Section className="pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 px-7 py-16 text-center md:px-16">
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(139,92,246,0.18), transparent 70%)",
              }}
            />
            <h2 className="font-display display-md mx-auto max-w-2xl font-light text-ink">
              Didn’t find your question?
            </h2>
            <p className="mx-auto mt-5 max-w-lg leading-relaxed text-muted">
              Email us and you’ll get a real answer from a person, not a template.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <CTA href={`mailto:${SITE.email}`}>Email {SITE.email}</CTA>
              <GhostCTA href="/apply">Apply now</GhostCTA>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
