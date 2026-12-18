export type Crumb = { label: string; href: string | null };

export type RailLink = { label: string; href: string };

export type Section = {
  h2?: string;
  /** May contain inline links written as [text](/href) and `code` spans. */
  paragraphs?: string[];
  list?: string[];
  steps?: string[];
  policyLinks?: RailLink[];
  /** True on guides: renders the author and last-updated line. */
  byline?: boolean;
  /**
   * Never rendered. Records what the client still has to supply before launch,
   * so nothing unfinished can reach a visitor.
   */
  notes?: string[];
};

export type Cta = {
  heading: string;
  note: string;
  href: string;
  label: string;
};

export type DocPage = {
  url: string;
  /**
   * Overrides the shared guide date, so re-checking one guide does not claim
   * the others were revised too. ISO date plus the form shown on the page.
   */
  updated?: { iso: string; label: string };
  /** ISO date first published, when later than the site launch (GUIDE_UPDATED_ISO). */
  published?: string;
  title: string;
  description: string;
  trail: Crumb[];
  eyebrow: string;
  h1: string;
  lead: string;
  /** Optional photograph behind the sub-hero, on the side away from the copy. */
  image?: { src: string; alt: string };
  sections: Section[];
  cta: Cta;
  rail: { heading: string; items: RailLink[] } | null;
};

export type Faq = { q: string; a: string };

export type IndexRow = {
  no?: string;
  title: string;
  summary: string;
  href: string;
};
