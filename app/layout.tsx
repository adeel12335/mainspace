import type { Metadata, Viewport } from "next";

import { JsonLd } from "@/components/JsonLd";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BOILERPLATE, EMAIL, PHONE_HREF, SITE, SITE_NAME } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Wikipedia consulting and page help | Mainspace Advisory",
    template: "%s",
  },
  description: BOILERPLATE,
  // The SVG is what modern browsers use. The .ico is there because browsers
  // and crawlers request /favicon.ico whether or not anything links to it, and
  // it was answering 404; the PNG is what iOS saves to a home screen.
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#07182a",
};

const organisationLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE}/#organization`,
  name: SITE_NAME,
  areaServed: "Worldwide",
  knowsAbout: [
    "Wikipedia notability",
    "Wikipedia paid-contribution disclosure",
    "Articles for Creation",
    "Wikipedia conflict of interest guideline",
  ],
  url: `${SITE}/`,
  logo: `${SITE}/assets/logo.svg`,
  email: EMAIL,
  telephone: PHONE_HREF.replace("tel:", ""),
  description: BOILERPLATE,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: EMAIL,
    telephone: PHONE_HREF.replace("tel:", ""),
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The class is set by the inline script below before React hydrates, so
    // React is told not to treat it as a mismatch.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/HankenGrotesk-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/PlusJakartaSans-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Marks the page as motion-driven before the first paint, so headings
            start below their line instead of flashing in and then dropping.
            The stylesheet reveals them on its own after 3s should Motion.tsx
            never run, and nothing hides under prefers-reduced-motion. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-motion')" }}
        />
        <JsonLd data={organisationLd} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE}/#website`,
            name: SITE_NAME,
            url: `${SITE}/`,
            description: BOILERPLATE,
            inLanguage: "en",
            publisher: { "@id": `${SITE}/#organization` },
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="progress" aria-hidden="true">
          <span />
        </div>

        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />

        <Motion />
      </body>
    </html>
  );
}
