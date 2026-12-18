# Mainspace Advisory

A Next.js (App Router) site for a Wikipedia consultancy. All copy comes from
*Mainspace Advisory: complete website content*, version 3.

```
npm install
npm run dev      # http://localhost:4173
npm run build    # static export into out/
```

`next.config.mjs` sets `output: "export"`, so `npm run build` produces a plain
folder of HTML that can go on any static host. To deploy on a Node host instead
(and move the forms to a server action), remove that line and
`images.unoptimized`.

## Layout

| Path | What it holds |
| --- | --- |
| `app/` | Routes, `globals.css`, `sitemap.ts`, `robots.ts`, `not-found.tsx` |
| `components/` | Header, footer, forms, article renderer, motion layer |
| `content/` | The copy, as typed data: `pages.ts`, `faq.ts`, `indexes.ts` |
| `lib/` | `site.ts` (nav, footer, `pageMeta`), `types.ts`, `content.ts`, `schema.ts` |
| `public/assets/` | Images, self-hosted fonts, logos, licences |
| `legacy/` | The static site this replaced. Nothing here is served. |

**To change copy, edit `content/`, not the components.** Inline links are
written as `[label](/href)` and rendered by `<RichText>`; `` `code` `` works
too. Each section can also carry a `notes` array, which is never rendered and
records what the client still has to supply.

Navigation and the footer live in `lib/site.ts`. Change them once and every page
follows.

## SEO

- Per page: title, meta description, canonical and Open Graph, from `pageMeta()`
- `Organization` on every page (in the root layout), `BreadcrumbList` on every
  page below the home page, `FAQPage` on `/faq`, `Article` on the six guides
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`
- 26 URLs in the sitemap; the 404 page is excluded and has no canonical

## Type and navigation

Two families, subset to Latin and served as woff2, both variable on weight:
**Plus Jakarta Sans** for headings and UI, **Hanken Grotesk** for running text.
The look follows the established consulting-template pattern (info bar, solid
header, photo hero with promise boxes overlapping it, collage, icon service
cards, dark figures band, timeline, accordion, CTA band), built only from the
site's own copy. It lives in LAYER 12 at the end of `globals.css`, which
overrides the layers above and keeps their class names, so every page follows.
The earlier layers were pruned on 18 Dec 2026: rules no page uses, and values
a later layer always overrode, were taken out, checked against every page at
eight widths with no change in any element's computed style. Accent words in headings come from the `accent` / `accentLast` props on
`<Kinetic>`. `Inter-*.woff2` are no longer used.

The menu is six top-level items; four open a **mega menu** (icon, label and a
one-line description per link, plus a feature card), defined in `NAV` in
`lib/site.ts` with icons in `components/NavIcons.tsx`. The header is a floating
pill over each page's dark hero, so heroes reserve `--hdr` at their top. On
desktop the panels are CSS only, opening on hover and on focus-within, so they
work from the keyboard without a script; in the mobile drawer each group is an
accordion opened by the chevron beside its label (the label stays a link).
These rules are in LAYER 13 of `globals.css`.

## Hero and surfaces

The hero carries a canvas particle field (`components/Particles.tsx`), a short
three-field form (`components/HeroForm.tsx`) and the headline claim. The
particle canvas stops when the tab is hidden, when the hero scrolls out of view
and under `prefers-reduced-motion`, so it costs nothing while nobody is looking.

The hero form hands its three answers to the full notability form through
`sessionStorage`, not the URL: a name and an email are personal data and have no
business in a query string, a history entry or a server log.

Glass surfaces use the `.glass` class (blur, saturate, a lit top edge); buttons
are gradient-filled with an inset highlight, a soft glow and a sheen that sweeps
on hover. The sheen is removed under `prefers-reduced-motion`.

## Motion

`components/Motion.tsx` runs every scroll effect from one rAF-throttled sweep,
re-initialised on each route change. IntersectionObserver is deliberately not
used: it samples only when the browser delivers a callback, so an element
scrolled past between two deliveries never fires and stays invisible for good.

Headings split into words in `components/Kinetic.tsx` at render time rather than
by mutating the DOM after load, so React keeps ownership of that markup.

Everything is transform and opacity only, and switches off under
`prefers-reduced-motion`.

## Verified

Static export: 28 pages, no broken internal links, one H1 per page, no em
dashes, no curly quotes, no visible placeholder text, all JSON-LD valid. Both
forms were exercised through every validation path. Client-side navigation,
the dropdowns and the mobile drawer were all checked at 1280px and 375px, with
no console errors and no horizontal overflow.

## Still needed from the client

**[LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) is the list.** It gathers every
blank in one place, grouped, with a default where there is a sensible one, so it
can be answered in a single pass. The same points are marked in the code:
`grep -rn "BEFORE LAUNCH" app components content lib`.

In short: prices and turnaround across `/pricing` and the service pages; the
founder paragraph and "Where we work" on `/about`; reply time; contact details;
and a privacy policy and terms of service, which need a lawyer rather than us.

One of them is an obligation rather than a preference. Wikipedia's
paid-contribution policy requires a link to the user page of every person who
edits for the firm, on every site where paid editing is advertised, with each
user page linking back. Nothing else on the list carries that weight.

The three forms post to `/api/inquiries`, which checks reCAPTCHA v3, saves the
enquiry to MySQL and sends two emails (a copy to the inbox and an
acknowledgement to the sender, `lib/inquiry-mail.ts`). If the database is down
the inbox copy still goes, so a lead is not lost. Google's script loads when a
visitor first touches a form; if it can't load, or the server fails, the form
says why and offers the visitor's own mail app with the text filled in.

`legacy/method.html` and `legacy/sample-assessment.html` were superseded by
`/editing-standards` and are already marked `noindex`.
