import type { Metadata } from "next"
import { Section, Eyebrow } from "@/components/site/Ui"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms that apply to using the Ourii website.",
}

export default function TermsPage() {
  return (
    <Section className="pt-36">
      <div className="max-w-2xl">
        <Eyebrow>
          <span className="sr-only">Section: </span>Legal
        </Eyebrow>
        <h1 className="font-display display-lg mt-5 font-light text-ink">Terms of use</h1>

        {/* <div className="mt-6 rounded-xl border border-gold/30 bg-gold/8 p-5 text-sm leading-relaxed text-ink/90">
          <strong className="text-gold">Template — needs review.</strong> These cover use of the
          website only, not your management agreement. Have a lawyer draft and check both before
          you sign anyone.
        </div> */}

        <div className="mt-10 space-y-8 leading-relaxed text-muted">
          <section>
            <h2 className="font-display text-2xl text-ink">Who can use this site</h2>
            <p className="mt-3">
              This website and its application form are for people aged 18 or over. By applying you
              confirm you meet that requirement and that the information you give us is accurate.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Applying is not an agreement</h2>
            <p className="mt-3">
              Submitting the application form does not create a contract between us and does not
              obligate either side to anything. Any working relationship begins only when a
              separate written management agreement is signed by both parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">What the site says</h2>
            <p className="mt-3">
              Figures and examples shown here describe past results across our roster. They are not
              a prediction or guarantee of what any individual creator will earn.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Our content</h2>
            <p className="mt-3">
              The text, design and branding on this site belong to {SITE.name}. Please do not copy
              or republish them without permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Changes</h2>
            <p className="mt-3">
              We may update these terms as the site changes. The version published here is the one
              that applies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-3">
              Questions go to{" "}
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
