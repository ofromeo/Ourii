import type { Metadata, Viewport } from "next"

/**
 * Fonts are self-hosted via Fontsource rather than fetched from Google.
 * That means no third-party request on page load, no build-time dependency on
 * fonts.googleapis.com, and nothing leaking visitor IPs to Google - which
 * matters for an audience that cares about privacy.
 */
import "@fontsource-variable/fraunces"
import "@fontsource-variable/fraunces/wght-italic.css"
import "@fontsource-variable/space-grotesk"
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/500.css"

import "./globals.css"
import Starfield from "@/components/site/Starfield"
import Nav from "@/components/site/Nav"
import Footer from "@/components/site/Footer"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Creator management that earns your trust`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — Creator management that earns your trust`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Creator management that earns your trust`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE.url },
  applicationName: SITE.name,
}

export const viewport: Viewport = {
  themeColor: "#05060f",
  colorScheme: "dark",
}

/**
 * Organization schema. This is what lets Google connect the site to the brand
 * name and logo rather than treating them as unrelated strings, and it feeds
 * the logo shown beside search results.
 */
const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/ourii-mark-512.png`,
  image: `${SITE.url}/opengraph-image.png`,
  description: SITE.description,
  email: SITE.email,
  sameAs: SITE.socials.map((s) => s.href),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          // Schema.org markup is static and author-controlled, not user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
      </head>
      <body className="antialiased">
        {/* Mounted once here, so the starfield sits behind every route. */}
        <Starfield />

        <Nav />

        <main id="main" className="relative">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
