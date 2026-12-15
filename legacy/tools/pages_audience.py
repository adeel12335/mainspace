# -*- coding: utf-8 -*-
"""Who we help pages. Copy from the content spec, sections 11 to 15."""

from build import doc_page


def links_card(heading, items):
    rows = "".join(
        '                <li><a class="alink" href="%s">%s <i aria-hidden="true"></i></a></li>\n' % (href, label)
        for label, href in items
    )
    return (
        '            <div class="rail-card">\n'
        '              <h2>%s</h2>\n'
        '              <ul class="rail-links">\n%s'
        "              </ul>\n"
        "            </div>\n" % (heading, rows)
    )


# the SEO plan asks every "Who we help" page to link the notability assessment
# and the "Do I qualify" guide
AUDIENCE_RAIL = links_card("Read next", [
    ("Wikipedia notability assessment", "/services/notability-assessment"),
    ("Do I qualify for a Wikipedia article?", "/guides/do-i-qualify-for-a-wikipedia-page"),
])


def audience(url, title, description, label, h1, lead, sections, button):
    return {
        "url": url,
        "title": title,
        "description": description,
        "trail": [("Who we help", "/#who-we-help"), (label, None)],
        "eyebrow": "Who we help",
        "h1": h1,
        "lead": lead,
        "body": doc_page(
            sections,
            cta={"heading": button, "note": "Send the best coverage you know of and we'll tell you where you stand.",
                 "href": "/notability-check", "label": "Check if I qualify"},
            rail_extra=AUDIENCE_RAIL,
        ),
    }


PAGES = [

    audience(
        "/who-we-help/companies",
        "Wikipedia pages for companies | Mainspace Advisory",
        "Company Wikipedia articles face Wikipedia's strictest notability rules. We tell you where you stand, then draft or correct your article the right way.",
        "Companies",
        "Wikipedia pages for companies",
        "Wikipedia is harder on companies than on almost any other subject. Its guideline for organisations excludes most of what companies usually point to: press releases, funding announcements, product launches, awards from industry bodies, and articles based on interviews with the founders. In one late-2025 sample of drafts sent for review, 15% of business drafts were approved, and 6% of tech company drafts.",
        [
            {"p": ["That doesn't mean your company can't have an article. It means the case has to rest on in-depth coverage by journalists, analysts or authors who chose to write about you. Our notability assessment tells you whether that coverage exists."]},
            {"h2": "If you already have an article",
             "p": ["The usual problems are outdated figures, old leadership, and sections that give an old controversy more space than the sources do now. We fix those through disclosed requests on the talk page."]},
            {"h2": "For communications teams",
             "p": ["We also offer training and a written internal Wikipedia policy, so staff know not to edit the article themselves."]},
        ],
        "Check if your company qualifies",
    ),

    audience(
        "/who-we-help/executives-and-founders",
        "Wikipedia for executives and founders | Mainspace Advisory",
        "Honest advice on whether you qualify for a Wikipedia biography, and help correcting an existing one through Wikipedia's own process.",
        "Executives and founders",
        "Wikipedia pages for executives and founders",
        "A senior title doesn't make someone notable on Wikipedia. Coverage does. Profiles in national newspapers, books that discuss your work, and long features in serious trade publications all count. Quotes in articles about your company, conference bios and podcast interviews usually don't.",
        [
            {"h2": "Biographies are held to stricter rules",
             "p": ["Biographies of living people are held to stricter rules than other articles. Every claim needs a reliable source, and editors remove unsourced personal details quickly. A good biography is factual and fairly dry. That's what makes it last."]},
            {"h2": "The company and the founder are judged separately",
             "p": ["Sometimes the honest answer is that the company qualifies for an article and the founder doesn't yet, or the other way round. We'll tell you which."]},
        ],
        "Check if you qualify",
    ),

    audience(
        "/who-we-help/academics",
        "Wikipedia for academics and researchers | Mainspace Advisory",
        "Academics have their own Wikipedia notability guideline. We assess where you stand and draft or correct articles with proper citations.",
        "Academics",
        "Wikipedia pages for academics and researchers",
        "Academics are judged under their own notability guideline, which looks at things like significant impact on the field, major awards, named chairs, election to learned societies and editorship of major journals. That means some researchers qualify without much press coverage, and some well-known ones don't.",
        [
            {"h2": "What we do",
             "p": ["We read your record against that guideline and tell you where you stand. If you qualify, we write a draft that describes your work accurately and cites published sources, not your CV or university profile alone. If you already have an article, we can request corrections to titles, affiliations and descriptions of your research.",
                   "<!-- BEFORE LAUNCH: the spec asks you to check Wikipedia's academic notability\n                 criteria (WP:NPROF) against this wording. -->"]},
        ],
        "Check if you qualify",
    ),

    audience(
        "/who-we-help/authors-and-artists",
        "Wikipedia for authors and artists | Mainspace Advisory",
        "Reviews, critical writing and coverage of your work are what count on Wikipedia. We tell you whether you have enough, then help with the article.",
        "Authors and artists",
        "Wikipedia pages for authors, artists and musicians",
        "For creative work, the sources that count are reviews in established publications, critical writing about your work, and serious coverage of your career. Wikipedia's specific guidelines for creative professionals also look at things like major awards and work held in significant collections. Sales figures, follower counts and self-published press kits don't help much.",
        [
            {"h2": "What the assessment tells you",
             "p": ["Drafts in the arts tend to do better at review than drafts about businesses, provided the sources are there. Our assessment tells you which of your reviews and coverage will carry weight, and whether a separate article for a book, album or exhibition might qualify on its own."]},
        ],
        "Check if you qualify",
    ),

    audience(
        "/who-we-help/nonprofits",
        "Wikipedia pages for nonprofits | Mainspace Advisory",
        "Nonprofits face the same notability test as companies. We help charities and foundations find out where they stand and keep their articles accurate.",
        "Nonprofits",
        "Wikipedia pages for nonprofits and foundations",
        "Wikipedia applies the same organisations guideline to nonprofits as to companies, so good work alone doesn't qualify an organisation. What counts is in-depth coverage in reliable sources that the organisation didn't write or pay for. Annual reports, grant announcements and partner websites usually don't count.",
        [
            {"h2": "Existing charity articles",
             "p": ["Many established charities already have an article that's out of date: old leadership and old figures. Those are usually easy to correct through talk-page requests. For newer organisations, our assessment tells you honestly whether an article is realistic yet.",
                   "<!-- BEFORE LAUNCH: add a line about nonprofit pricing if you plan to offer it. -->"]},
        ],
        "Check if your organisation qualifies",
    ),

]
