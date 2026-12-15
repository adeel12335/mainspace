#!/usr/bin/env python3
"""
Builds the Mainspace Advisory pages that share one shell.

The header and footer are lifted straight out of index.html, so that file stays
the single source of truth for navigation and the legal block: change it there,
re-run this, and every generated page follows.

All copy comes from "Mainspace Advisory: complete website content", version 3.
House style from that document: no em dashes, no curly quotes, no bold in body
copy, sentence case headings, one H1 per page. Facts the client still has to
supply are left out of the page and recorded as an HTML comment instead.

Usage:  python tools/build.py
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://mainspaceadvisory.com"
ASSET_V = "20"


# --------------------------------------------------------------------------
# shell
# --------------------------------------------------------------------------

def _slice(text, start, end):
    i = text.index(start)
    j = text.index(end, i) + len(end)
    return text[i:j]


def shell_parts():
    src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    header = _slice(src, '  <div class="utility-bar">', "  </header>")
    footer = _slice(src, '  <footer class="site-footer">', "  </footer>")
    # generated pages sit in folders, so every path has to be absolute
    header = header.replace('src="./assets/', 'src="/assets/')
    footer = footer.replace('src="./assets/', 'src="/assets/')
    return header, footer


def crumbs(trail):
    """trail: list of (label, href or None) ending with the current page."""
    out = ['<p class="crumbs"><a href="/">Home</a>']
    for label, href in trail:
        out.append(' <span aria-hidden="true">/</span> ')
        out.append('<a href="%s">%s</a>' % (href, label) if href else label)
    out.append("</p>")
    return "".join(out)


def breadcrumb_schema(url, trail):
    items = [{"name": "Home", "item": SITE + "/"}]
    for label, href in trail:
        items.append({"name": label, "item": SITE + (href or url)})
    rows = []
    for i, it in enumerate(items, 1):
        rows.append(
            '      { "@type": "ListItem", "position": %d, "name": "%s", "item": "%s" }'
            % (i, it["name"], it["item"])
        )
    return (
        '  <script type="application/ld+json">\n'
        '  {\n    "@context": "https://schema.org",\n'
        '    "@type": "BreadcrumbList",\n    "itemListElement": [\n'
        + ",\n".join(rows)
        + "\n    ]\n  }\n  </script>\n"
    )


PAGE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#07182a">

  <title>{title}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{site}{url}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Mainspace Advisory">
  <meta property="og:url" content="{site}{url}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}">
  <meta property="og:image" content="{site}/assets/advisory-boardroom.webp">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/InstrumentSerif_400Regular.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="preload" href="/assets/Inter_400Regular.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="/styles.css?v={v}">
  <script src="/site.js?v={v}" defer></script>

{schema}</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <div class="progress" aria-hidden="true"><span></span></div>

{header}

  <main id="main">
    <header class="sub-hero">
      <span class="grain" aria-hidden="true"></span>
      <div class="wrap">
        {crumbs}
        <p class="eyebrow eyebrow--light">{eyebrow}</p>
        <h1 class="rt">{h1}</h1>
        <p class="lead">{lead}</p>
      </div>
    </header>

{body}
  </main>

{footer}
</body>
</html>
"""


CTA_RAIL = """          <aside class="rail" aria-label="Next step">
            <div class="rail-card rail-card--cta">
              <h2>{heading}</h2>
              <p>{note}</p>
              <a class="btn btn--block" href="{href}">{label} <i aria-hidden="true"></i></a>
            </div>
{extra}          </aside>
"""


def doc_page(sections, cta, rail_extra=""):
    """Main article on the left, a sticky next-step card on the right."""
    body = []
    for sec in sections:
        inner = []
        if sec.get("h2"):
            inner.append("            <h2>%s</h2>" % sec["h2"])
        for para in sec.get("p", []):
            inner.append("            <p>%s</p>" % para)
        if sec.get("list"):
            inner.append('            <ul class="plain-list">')
            for item in sec["list"]:
                inner.append("              <li>%s</li>" % item)
            inner.append("            </ul>")
        if sec.get("html"):
            inner.append(sec["html"])
        body.append(
            '          <section>\n%s\n          </section>' % "\n".join(inner)
        )

    return (
        '    <div class="section">\n'
        '      <div class="wrap doc-layout">\n'
        '        <div class="article-flow">\n'
        + "\n\n".join(body)
        + "\n        </div>\n\n"
        + CTA_RAIL.format(extra=rail_extra, **cta)
        + "      </div>\n    </div>\n"
    )


def write(path, html):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8", newline="\n").write(html)
    return path


def build(pages):
    header, footer = shell_parts()
    written = []
    for p in pages:
        if p["url"] == "/404":
            out = "404.html"          # what static hosts look for
        else:
            out = p["url"].strip("/")
            out = os.path.join(out, "index.html") if out else "index.html"
        schema = breadcrumb_schema(p["url"], p["trail"])
        if p.get("schema"):
            schema += p["schema"]
        html = PAGE.format(
            title=p["title"],
            description=p["description"],
            url=p["url"],
            site=SITE,
            v=ASSET_V,
            schema=schema,
            header=header,
            footer=footer,
            crumbs=crumbs(p["trail"]),
            eyebrow=p["eyebrow"],
            h1=p["h1"],
            lead=p["lead"],
            body=p["body"],
        )
        written.append(write(out, html))
    return written


EXTRA_URLS = ["/", "/notability-check"]   # hand-written pages


def sitemap(urls):
    rows = "".join("  <url><loc>%s%s</loc></url>\n" % (SITE, u) for u in urls)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + rows + "</urlset>\n")


if __name__ == "__main__":
    import pages, pages_audience, pages_company, pages_faq, pages_guides, pages_misc

    all_pages = (pages.PAGES + pages_audience.PAGES + pages_company.PAGES
                 + pages_faq.PAGES + pages_guides.PAGES + pages_misc.PAGES)

    for path in build(all_pages):
        print("wrote", path)

    urls = EXTRA_URLS + [p["url"] for p in all_pages if p["url"] != "/404"]
    write("sitemap.xml", sitemap(urls))
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE)
    print("wrote sitemap.xml and robots.txt (%d urls)" % len(urls))
