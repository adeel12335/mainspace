import type { Metadata, Viewport } from "next";

import { JsonLd } from "@/components/JsonLd";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BOILERPLATE, EMAIL, SITE, SITE_NAME } from "@/lib/site";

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
  description: BOILERPLATE,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: EMAIL,
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/SourceSerif4-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/Inter-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/Inter-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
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
