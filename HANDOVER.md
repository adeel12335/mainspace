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

Two families, subset to Latin and served as woff2: **Source Serif 4** (variable
on weight, used for display headings) and **Inter** (body and UI). 88 KB for the
whole site, down from 834 KB of TTFs. Source Serif was chosen over Instrument
Serif and Fraunces because reviewers consistently describe it as the more
institutional of the three, which suits an advisory firm.

The menu is six grouped items rather than seven loose links, so every page is
reachable from it. The dropdowns are CSS only, opening on hover and on
focus-within, so they work for the keyboard without a script; on mobile the
drawer simply shows each group expanded.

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

Search the repo for `BEFORE LAUNCH` to find each one in place.

- **Required by Wikipedia's paid-contribution disclosure policy:** a link to the
  Wikipedia user page of every person who edits for Mainspace Advisory, in the
  footer (`components/SiteFooter.tsx`) and on `/about`, with each user page
  linking back to this site.
- Prices and turnaround times, which is most of what `/pricing` is waiting on,
  plus the per-service figures in `content/pages.ts`.
- The founder paragraph on `/about`.
- Reply time on the notability check form and in the FAQ.
- A 1200x630 share image; `pageMeta()` currently points at a photo.
- Privacy policy and terms of service. The content spec deliberately does not
  draft them. Once they exist, restore the Legal column in `lib/site.ts`.
- A proof section on the home page, if there are client quotes or numbers worth
  standing behind. The spec says a thin or invented one does more harm than
  none, so it is left out.

Forms currently compose an email and hand it to the visitor's mail app. The
spec's thank-you page and automatic reply both need a backend, so neither was
faked.

`legacy/method.html` and `legacy/sample-assessment.html` were superseded by
`/editing-standards` and are already marked `noindex`.
