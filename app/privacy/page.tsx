import type { Metadata } from "next"
import { Section, Eyebrow } from "@/components/site/Ui"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Ourii collects, uses and stores the information you send us.",
}

export default function PrivacyPage() {
  return (
    <Section className="pt-36">
      <div className="max-w-2xl">
        <Eyebrow>
          <span className="sr-only">Section: </span>Legal
        </Eyebrow>
        <h1 className="font-display display-lg mt-5 font-light text-ink">Privacy policy</h1>

        {/* <div className="mt-6 rounded-xl border border-gold/30 bg-gold/8 p-5 text-sm leading-relaxed text-ink/90">
          <strong className="text-gold">Template — needs review.</strong> This is a starting point
          written to match how the site actually works. Have a lawyer in your jurisdiction check it
          before you launch, especially if you take applications from the UK or EU.
        </div> */}

        <div className="mt-10 space-y-8 leading-relaxed text-muted">
          <section>
            <h2 className="font-display text-2xl text-ink">What we collect</h2>
            <p className="mt-3">
              When you submit the application form we store the answers you give us: your name,
              email, optional phone number, age range, country, social handles, and the details you
              share about your platforms, availability and goals. We also record the date of
              submission and basic technical information sent by your browser.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Why we collect it</h2>
            <p className="mt-3">
              Solely to review your application and to contact you about it. We do not sell your
              information, share it with advertisers, or pass it to any third party outside the
              team reviewing applications.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">How long we keep it</h2>
            <p className="mt-3">
              If we work together, for as long as you are a client and for the period required by
              tax and contract law afterwards. If we do not work together, we keep your application
              for six months in case circumstances change, then delete it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Where it is stored</h2>
            <p className="mt-3">
              Applications are stored in a MongoDB database with access limited to the people
              reviewing them. The site is served over an encrypted connection.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Your choices</h2>
            <p className="mt-3">
              You can ask us at any time for a copy of what we hold about you, ask us to correct
              it, or ask us to delete it entirely. Email{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-rose-soft transition-colors hover:text-ink"
              >
                {SITE.email}
              </a>{" "}
              and we will action it. You do not need to give a reason.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Age</h2>
            <p className="mt-3">
              This site and our services are for people aged 18 and over. We do not knowingly
              collect information from anyone under 18, and we delete it immediately if we discover
              we have.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-3">
              Questions about this policy go to{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-rose-soft transition-colors hover:text-ink"
              >
                {SITE.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </Section>
  )
}
