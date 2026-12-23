/**
 * Every canonical URL, Open Graph URL and sitemap entry is built from this.
 * Set NEXT_PUBLIC_SITE_URL before building when the site goes somewhere else,
 * for example a Hostinger preview domain:
 *   NEXT_PUBLIC_SITE_URL=https://preview.example.com npm run build
 * Leaving it unset keeps the live domain.
 */
export const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mainspaceadvisory.com"
).replace(/\/$/, "");
export const SITE_NAME = "Mainspace Advisory";
export const EMAIL = "info@mainspaceadvisory.com";
/** The number for calls, shown as written. PHONE_HREF is the same number in
 *  the form tel: links need: the comma makes a phone pause after the call
 *  connects and then dial the extension on its own. PHONE_SCHEMA is the
 *  RFC 3966 form search engines read in the structured data. */
export const PHONE = "+1 (732) 610-5767 ext. 800";
/** Shown to the city only, on purpose: the street address stays private and
 *  is not kept anywhere in this repository. */
export const LOCATION = "Humble, Texas, USA";
export const PHONE_HREF = "tel:+17326105767,800";
export const PHONE_SCHEMA = "+1-732-610-5767;ext=800";
/** WhatsApp only, not for calls. WHATSAPP_HREF opens a chat in the app. */
export const WHATSAPP = "+1 (712) 414-0542";
export const WHATSAPP_HREF = "https://wa.me/17124140542";

/** Live chat (tawk.to). The two ids come from the tawk.to dashboard:
 *  Administration > Chat Widget. The privacy policy names tawk.to, so update
 *  it too if the chat provider ever changes. */
export const TAWK_PROPERTY_ID = "6b242007f1142243cdef632a";
export const TAWK_WIDGET_ID = "1ka2hq7ff";

/** Google Analytics 4 web stream. The privacy policy names Google Analytics,
 *  so update it too if this is ever removed. */
export const GA_MEASUREMENT_ID = "G-CV31LYDZDR";
/** Google Ads account tag. It rides on the same gtag.js as Analytics, so the page loads one Google script, not two. */
export const GOOGLE_ADS_ID = "AW-18642445350";
/** Google Ads conversion actions (Goals > Conversions), fired from lib/track.ts. */
export const ADS_LEAD_SEND_TO = "AW-18642445350/cNrFCIHIstIdEKbItLlF"; // Submit lead form
export const ADS_CALL_SEND_TO = "AW-18642445350/g6ejCK3xstIdEKbItLlF"; // Phone call click

/** Public reCAPTCHA site key. The matching secret is RECAPTCHA_SECRET on the
 *  server and is never shipped to the browser. */
export const RECAPTCHA_SITE_KEY = "6LeBR0ouAAAAALXn5fiFcmKf6A0lJKoC4tf9CLvj";

/** Used as the 50-word boilerplate in the footer and as the Organization description. */
export const BOILERPLATE =
  "Mainspace Advisory is a Wikipedia consultancy. We assess notability, write neutral drafts for Wikipedia's review process and request corrections, always within Wikipedia's rules.";

export type NavLink = {
  label: string;
  href: string;
  /** One line under the label in the mega menu. */
  desc?: string;
  /** A key in components/NavIcons.tsx. */
  icon?: string;
};

export type NavItem = {
  label: string;
  href: string;
  /** Rendered as a mega menu on desktop and an accordion in the mobile drawer. */
  children?: NavLink[];
  /** The card on the right of the mega menu. */
  feature?: { title: string; text: string; href: string; label: string };
  /** The "see everything" link under the mega menu's links. */
  all?: { label: string; href: string };
};

/**
 * Six top-level items, so every page is reachable from the menu. Each parent
 * is a real page. The descriptions are menu microcopy drawn from each page's
 * own content; change the page and check its line here.
 */
export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Notability assessment", href: "/services/notability-assessment", icon: "search", desc: "A written verdict on whether you qualify" },
      { label: "New articles", href: "/services/wikipedia-page-creation", icon: "draft", desc: "A neutral, cited draft, taken through review" },
      { label: "Corrections and updates", href: "/services/wikipedia-page-corrections", icon: "fix", desc: "Sourced requests to fix what's wrong" },
      { label: "Monitoring", href: "/services/wikipedia-monitoring", icon: "watch", desc: "Know when your article changes" },
      { label: "Training", href: "/services/wikipedia-training", icon: "teach", desc: "Wikipedia's rules, for comms and PR teams" },
    ],
    all: { label: "All services", href: "/services" },
    feature: {
      title: "Not sure where to start?",
      text: "Most clients start with a notability assessment. It tells you, and us, which of the other services make sense.",
      href: "/notability-check",
      label: "Check if I qualify",
    },
  },
  {
    label: "Who we help",
    href: "/#who-we-help",
    children: [
      { label: "Companies", href: "/who-we-help/companies", icon: "building", desc: "Held to a stricter version of the test" },
      { label: "Executives and founders", href: "/who-we-help/executives-and-founders", icon: "person", desc: "A page rests on coverage, not rank" },
      { label: "Academics and researchers", href: "/who-we-help/academics", icon: "cap", desc: "Judged under their own guideline" },
      { label: "Authors and artists", href: "/who-we-help/authors-and-artists", icon: "draft", desc: "Reviews and critical writing count" },
      { label: "Nonprofits and foundations", href: "/who-we-help/nonprofits", icon: "heart", desc: "Good work alone doesn't qualify" },
    ],
    feature: {
      title: "Do you qualify?",
      text: "Send us the best three articles written about you (not by you). We'll tell you what we think.",
      href: "/notability-check",
      label: "Start a notability check",
    },
  },
  {
    label: "Guides",
    href: "/guides",
    children: [
      { label: "Do I qualify?", href: "/guides/do-i-qualify-for-a-wikipedia-page", icon: "check", desc: "Which sources count, and which don't" },
      { label: "Asking for a correction", href: "/guides/how-to-correct-a-wikipedia-article", icon: "fix", desc: "Write a talk-page request editors act on" },
      { label: "Spotting a Wikipedia scam", href: "/guides/wikipedia-scams", icon: "shield", desc: "The warning signs, and what to do" },
      { label: "Creating a company page", href: "/guides/how-to-create-a-wikipedia-page-for-your-company", icon: "building", desc: "What a company needs first" },
      { label: "What a page costs", href: "/guides/wikipedia-page-cost", icon: "tag", desc: "What moves the price, and why" },
      { label: "Declined or deleted", href: "/guides/wikipedia-page-declined-or-deleted", icon: "alert", desc: "Why drafts fail, and what helps" },
      { label: "How long approval takes", href: "/guides/how-long-does-wikipedia-approval-take", icon: "steps", desc: "The review queue, and how to avoid delays" },
    ],
    all: { label: "All guides", href: "/guides" },
    feature: {
      title: "Wikipedia guides",
      text: "What we would tell you if you called and asked. No sign-up, and nothing held back for a sales call.",
      href: "/guides",
      label: "Read the guides",
    },
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Mainspace", href: "/about", icon: "info", desc: "Who we are and how we work" },
      { label: "Articles we have worked on", href: "/portfolio", icon: "doc", desc: "Our work, on the public record" },
      { label: "How we work", href: "/how-we-work", icon: "steps", desc: "The process, in order" },
      { label: "Our editing standards", href: "/editing-standards", icon: "shield", desc: "The rules we keep to" },
      { label: "Questions clients ask", href: "/faq", icon: "question", desc: "Straight answers before you start" },
    ],
    feature: {
      title: "Done by the rules",
      text: "We work the way Wikipedia's own policies ask, which is what makes an article last.",
      href: "/editing-standards",
      label: "Read our standards",
    },
  },
  { label: "Contact", href: "/contact" },
];

export type FooterLink = { label: string; href: string };

/** Four link columns. The email, phone and WhatsApp sit in the footer's brand
 *  column, and the privacy policy and terms in its bottom line. */
export const FOOTER_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Notability assessment", href: "/services/notability-assessment" },
      { label: "New articles", href: "/services/wikipedia-page-creation" },
      { label: "Corrections and updates", href: "/services/wikipedia-page-corrections" },
      { label: "Monitoring", href: "/services/wikipedia-monitoring" },
      { label: "Training", href: "/services/wikipedia-training" },
    ],
  },
  {
    heading: "Who we help",
    links: [
      { label: "Companies", href: "/who-we-help/companies" },
      { label: "Executives and founders", href: "/who-we-help/executives-and-founders" },
      { label: "Academics", href: "/who-we-help/academics" },
      { label: "Authors and artists", href: "/who-we-help/authors-and-artists" },
      { label: "Nonprofits", href: "/who-we-help/nonprofits" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our work", href: "/portfolio" },
      { label: "Editing standards", href: "/editing-standards" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Guides",
    links: [
      { label: "Do I qualify?", href: "/guides/do-i-qualify-for-a-wikipedia-page" },
      { label: "Asking for a correction", href: "/guides/how-to-correct-a-wikipedia-article" },
      { label: "Spotting a Wikipedia scam", href: "/guides/wikipedia-scams" },
      { label: "Creating a company page", href: "/guides/how-to-create-a-wikipedia-page-for-your-company" },
      { label: "What a page costs", href: "/guides/wikipedia-page-cost" },
      { label: "Declined or deleted", href: "/guides/wikipedia-page-declined-or-deleted" },
      { label: "How long approval takes", href: "/guides/how-long-does-wikipedia-approval-take" },
    ],
  },
];

/**
 * Builds the per-page metadata shared by every route: canonical URL and the
 * Open Graph block. Next merges this with the title and description.
 */
export function pageMeta(path: string, title: string, description: string) {
  const url = path === "/" ? SITE + "/" : SITE + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      siteName: SITE_NAME,
      url,
      title,
      description,
      // 1200x630, the size every platform crops to. Built from the brand's own
      // logo and faces; the source steps are in tools/og-share.py.
      images: [
        {
          url: `${SITE}/assets/og-share.png`,
          width: 1200,
          height: 630,
          alt: "Mainspace Advisory: Wikipedia consulting that follows Wikipedia's rules",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${SITE}/assets/og-share.png`],
    },
  };
}

export function breadcrumbLd(trail: { label: string; href: string | null }[], url: string) {
  // next.config sets trailingSlash, so a crumb has to end in a slash to point
  // at the same URL the page declares as canonical. A fragment keeps its shape:
  // "/#who-we-help" is a place on the home page, not a page of its own.
  const canonical = (href: string) => {
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      return `${SITE}${path.endsWith("/") ? path : `${path}/`}#${hash}`;
    }
    return `${SITE}${href.endsWith("/") ? href : `${href}/`}`;
  };

  const items = [{ name: "Home", item: `${SITE}/` }];
  trail.forEach((c) => items.push({ name: c.label, item: canonical(c.href ?? url) }));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
}
