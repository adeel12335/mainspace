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
export const EMAIL = "contact@mainspaceadvisory.com";

/** Used as the 50-word boilerplate in the footer and as the Organization description. */
export const BOILERPLATE =
  "Mainspace Advisory is a Wikipedia consultancy. We assess notability, write neutral drafts for Wikipedia's review process and request corrections, with our paid role always disclosed.";

export type NavItem = {
  label: string;
  href: string;
  /** Rendered as a dropdown on desktop and an indented group on mobile. */
  children?: { label: string; href: string }[];
};

/**
 * Six top-level items instead of seven loose links, so every page is reachable
 * from the menu and the bar has room to breathe. Each parent is a real page.
 */
export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Notability assessment", href: "/services/notability-assessment" },
      { label: "New articles", href: "/services/wikipedia-page-creation" },
      { label: "Corrections and updates", href: "/services/wikipedia-page-corrections" },
      { label: "Monitoring", href: "/services/wikipedia-monitoring" },
      { label: "Training", href: "/services/wikipedia-training" },
    ],
  },
  {
    label: "Who we help",
    href: "/#who-we-help",
    children: [
      { label: "Companies", href: "/who-we-help/companies" },
      { label: "Executives and founders", href: "/who-we-help/executives-and-founders" },
      { label: "Academics and researchers", href: "/who-we-help/academics" },
      { label: "Authors and artists", href: "/who-we-help/authors-and-artists" },
      { label: "Nonprofits and foundations", href: "/who-we-help/nonprofits" },
    ],
  },
  {
    label: "Guides",
    href: "/guides",
    children: [
      { label: "All guides", href: "/guides" },
      { label: "Do I qualify?", href: "/guides/do-i-qualify-for-a-wikipedia-page" },
      { label: "Asking for a correction", href: "/guides/how-to-correct-a-wikipedia-article" },
      { label: "Spotting a Wikipedia scam", href: "/guides/wikipedia-scams" },
      { label: "Creating a company page", href: "/guides/how-to-create-a-wikipedia-page-for-your-company" },
      { label: "What a page costs", href: "/guides/wikipedia-page-cost" },
      { label: "Declined or deleted", href: "/guides/wikipedia-page-declined-or-deleted" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Mainspace", href: "/about" },
      { label: "Articles we have worked on", href: "/portfolio" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Our editing standards", href: "/editing-standards" },
      { label: "Questions clients ask", href: "/faq" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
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
      { label: "Articles we have worked on", href: "/portfolio" },
      { label: "Our editing standards", href: "/editing-standards" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: EMAIL, href: `mailto:${EMAIL}`, mail: true },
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
    ],
  },
  // BEFORE LAUNCH: add a "Legal" column with Privacy policy and Terms of service.
  // The content spec deliberately does not draft them, because a generic version
  // can be wrong in ways that matter; a lawyer or a reputable policy generator
  // should produce them for your company and country.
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
