# -*- coding: utf-8 -*-
"""
Page copy, taken from "Mainspace Advisory: complete website content", version 3.

Rules followed throughout, from that document:
  - no em dashes, no curly quotes, no bold inside body copy
  - sentence case headings, one H1 per page
  - where the document leaves a PLACEHOLDER, the sentence is left off the page
    and recorded as an HTML comment, so nothing unfinished is ever rendered.
"""

from build import doc_page


# --------------------------------------------------------------------------
# services overview
# --------------------------------------------------------------------------

SERVICE_ROWS = [
    ("01", "Notability assessment",
     "A written verdict on whether you qualify for a Wikipedia article, with the sources that count and the ones that don't.",
     "/services/notability-assessment"),
    ("02", "New articles",
     "A neutral, fully cited draft, submitted through Wikipedia's Articles for Creation process and followed through review.",
     "/services/wikipedia-page-creation"),
    ("03", "Corrections and updates",
     "Sourced change requests on an existing article's talk page, for errors, outdated facts and unsourced claims.",
     "/services/wikipedia-page-corrections"),
    ("04", "Monitoring",
     "We watch your article and related pages and tell you when something changes.",
     "/services/wikipedia-monitoring"),
    ("05", "Training",
     "A session for communications and PR teams on working with Wikipedia without breaking its rules.",
     "/services/wikipedia-training"),
]


def _service_rows():
    rows = []
    for no, title, text, href in SERVICE_ROWS:
        rows.append(
            '        <article class="svc-row reveal">\n'
            '          <span class="svc-row-no" aria-hidden="true">%s</span>\n'
            '          <div>\n'
            '            <h2>%s</h2>\n'
            '            <p>%s</p>\n'
            '          </div>\n'
            '          <a class="alink" href="%s">Read more <i aria-hidden="true"></i></a>\n'
            '        </article>' % (no, title, text, href)
        )
    return "\n".join(rows)


SERVICES_BODY = (
    '    <div class="wrap section">\n'
    '      <p class="lead measure reveal" style="margin-bottom:clamp(30px,3.6vw,48px)">'
    'Most clients start with a notability assessment. It tells you, and us, which of the other services make sense.</p>\n'
    '      <div class="svc-rows">\n'
    + _service_rows()
    + "\n      </div>\n"
    '      <!-- The content spec leaves out translation into other language Wikipedias,\n'
    '           Wikimedia Commons images and Wikidata work. Add them here if offered. -->\n'
    "    </div>\n"
)


# --------------------------------------------------------------------------
# page list
# --------------------------------------------------------------------------

PAGES = [

    {
        "url": "/services",
        "title": "Wikipedia consulting services | Mainspace Advisory",
        "description": "Wikipedia consulting services: notability assessments, new page drafts, correction requests, monitoring and training, all with disclosed paid editing.",
        "trail": [("Services", None)],
        "eyebrow": "Services",
        "h1": "Wikipedia consulting services",
        "lead": "Everything we do on Wikipedia happens in public, under our disclosed accounts. You can read every request we make for you, and every reply from Wikipedia's editors.",
        "body": SERVICES_BODY,
    },

    {
        "url": "/services/notability-assessment",
        "title": "Wikipedia notability assessment | Mainspace Advisory",
        "description": "Find out whether you qualify for a Wikipedia article before you pay for one. A written verdict, source by source, from people who know how reviewers read.",
        "trail": [("Services", "/services"), ("Notability assessment", None)],
        "eyebrow": "Service",
        "h1": "Wikipedia notability assessment",
        "lead": "Find out if you qualify before you pay for a draft",
        "body": doc_page(
            [
                {"p": ["Most Wikipedia drafts are declined because the subject isn't notable yet in Wikipedia's sense of the word. Notability has nothing to do with how successful or well known you are. It means reliable sources, independent of you, have written about you in some depth. Our assessment tells you whether those sources exist."]},
                {"h2": "What we do",
                 "p": ["We search news archives, books, journals and trade publications for coverage of you or your organisation, and add anything you send us. Then we sort it the way a Wikipedia reviewer would. Each source gets a short note on whether it counts toward notability and why."]},
                {"h2": "What you get",
                 "p": ["A written report with a plain verdict: yes, no, or not yet. If it's yes, the report lists the sources an article would be built on. If it's no or not yet, it tells you what kind of coverage is missing, which is often the most useful thing in it.",
                       "<!-- BEFORE LAUNCH: the spec also states the report length here, for example \"usually three to five pages\". -->"]},
                {"h2": "What doesn't count",
                 "list": ["Press releases and articles based on them.",
                          "Your own website and social media.",
                          "Paid or sponsored content.",
                          "Interviews where you do most of the talking.",
                          "Directory listings and databases.",
                          "Brief mentions in someone else's story."],
                 "html": '            <p>These can sometimes support a small fact inside an article, but they can\'t show that you\'re notable.</p>\n'
                         '            <!-- BEFORE LAUNCH: add a "Timing and price" section. The spec leaves both\n'
                         '                 to you: turnaround (for example five working days) and free or a price. -->'},
            ],
            cta={"heading": "Start a notability check",
                 "note": "Send the best coverage you know of and we'll tell you whether an article is realistic.",
                 "href": "/notability-check", "label": "Check if I qualify"},
        ),
    },

    {
        "url": "/services/wikipedia-page-creation",
        "title": "Wikipedia page creation service | Mainspace Advisory",
        "description": "A Wikipedia page creation service that works in the open: neutral, cited drafts submitted through Articles for Creation. No guarantees we can't keep.",
        "trail": [("Services", "/services"), ("New articles", None)],
        "eyebrow": "Service",
        "h1": "Wikipedia page creation, done through Wikipedia's own review",
        "lead": "A draft Wikipedia's reviewers can accept",
        "body": doc_page(
            [
                {"p": ["If your notability assessment says yes, we write the draft and see it through Wikipedia's review process. We write it the way Wikipedia wants it written, which isn't always the way clients first expect."]},
                {"h2": "How we write",
                 "p": ["Every statement has a citation to a reliable source. The tone is neutral and follows Wikipedia's Manual of Style. There are no adjectives of praise, and nothing the sources don't say. If you'd like a claim included, we need a source for it. If there's well-sourced criticism, a fair article mentions it, and reviewers will check.",
                       "You review the draft for factual errors before we submit. We'll fix anything that's wrong. We won't add promotional wording, even on request, because reviewers decline drafts that contain it."]},
                {"h2": "How it gets published",
                 "p": ["We submit the draft through Articles for Creation, with a disclosure that we were paid and by whom. A volunteer reviewer then accepts it, declines it with reasons, or asks for changes. That can take days, but it's often weeks and sometimes months, depending on the backlog.",
                       "If the draft is declined, we read the reason, fix what can be fixed and resubmit.",
                       "<!-- BEFORE LAUNCH: say how many resubmissions the fee covers. -->"]},
                {"h2": "After it's live",
                 "p": ["Once an article is published, anyone can edit it, and nobody owns it, including you and us. Monitoring is available if you'd like us to keep watch.",
                       "<!-- BEFORE LAUNCH: add a \"Price\" section. -->"]},
            ],
            cta={"heading": "Start with a notability check",
                 "note": "Every new article begins with a written verdict on the sources.",
                 "href": "/notability-check", "label": "Check if I qualify"},
        ),
    },

    {
        "url": "/services/wikipedia-page-corrections",
        "title": "Fix or update a Wikipedia page | Mainspace Advisory",
        "description": "Wrong or outdated information on your Wikipedia page? Our Wikipedia editing service posts disclosed, sourced edit requests and follows them through.",
        "trail": [("Services", "/services"), ("Corrections and updates", None)],
        "eyebrow": "Service",
        "h1": "Fix or update your Wikipedia page",
        "lead": "An existing article can be years out of date, or just wrong. Editing it yourself usually backfires. Wikipedia asks people with a conflict of interest, including anyone paid to represent you, to request changes on the article's talk page so an independent editor can review them. That's what we do.",
        "body": doc_page(
            [
                {"h2": "What we do",
                 "p": ["We read the article and its history, and list what's wrong or missing. For each change we write the exact wording we propose and attach the sources that support it. We post the requests on the talk page under our disclosed account, answer questions from editors, and follow up on requests that sit unanswered."]},
                {"h2": "What this works for",
                 "list": ["Wrong facts.",
                          "Outdated figures, titles or locations.",
                          "Missing events that good sources have covered.",
                          "Unsourced or poorly sourced claims.",
                          "Sections that give far more weight to something than the sources do."]},
                {"h2": "What it doesn't work for",
                 "p": ["Removing accurate, well-sourced criticism. Adding praise or marketing language. Changes we can't support with a reliable source. If what you want falls in this group, we'll say so before you pay. Asking for these changes tends to draw attention to the very thing you'd like gone."]},
                {"h2": "Timing",
                 "p": ["Editors respond on their own schedule, from a day to several weeks.",
                       "<!-- BEFORE LAUNCH: add the price, per request or per project. -->"]},
            ],
            cta={"heading": "Tell us what's wrong",
                 "note": "Send the article link and the passages you want looked at.",
                 "href": "/contact", "label": "Get in touch"},
        ),
    },

    {
        "url": "/services/wikipedia-monitoring",
        "title": "Wikipedia page monitoring | Mainspace Advisory",
        "description": "We watch your Wikipedia article and related pages, and tell you when something changes and what can be done about it.",
        "trail": [("Services", "/services"), ("Monitoring", None)],
        "eyebrow": "Service",
        "h1": "Wikipedia page monitoring",
        "lead": "Know when your article changes",
        "body": doc_page(
            [
                {"p": ["Wikipedia articles change all the time. Most edits are small and harmless. Some aren't, and it's better to hear about those from us than from a journalist or a customer."]},
                {"h2": "What we do",
                 "p": ["We watch your article, and if you like, related articles and the Wikidata item. When something changes, we check it. Small edits go into a monthly summary. Anything significant gets a note the same week, telling you what changed, whether it breaks a Wikipedia rule, and what we'd suggest."]},
                {"h2": "What we don't do",
                 "p": ["We don't revert edits ourselves. If a change needs fixing, we ask other editors on the talk page, the same way as any correction request.",
                       "<!-- BEFORE LAUNCH: add the monthly fee. -->"]},
            ],
            cta={"heading": "Ask about monitoring",
                 "note": "Tell us which article you want watched.",
                 "href": "/contact", "label": "Get in touch"},
        ),
    },

    {
        "url": "/services/wikipedia-training",
        "title": "Wikipedia training for PR teams | Mainspace Advisory",
        "description": "A hands-on session for PR and communications staff on how Wikipedia works, why editing your own article backfires, and how to ask for changes properly.",
        "trail": [("Services", "/services"), ("Training", None)],
        "eyebrow": "Service",
        "h1": "Wikipedia training for communications teams",
        "lead": "A lot of Wikipedia trouble starts with a well-meaning employee who edits the company's article. The edit gets reverted, the account gets flagged, and sometimes a note about it ends up in the article itself. A short session can prevent that.",
        "body": doc_page(
            [
                {"h2": "What the session covers",
                 "list": ["How Wikipedia decides what goes in an article, and who decides.",
                          "Notability and reliable sources, with examples from your own coverage.",
                          "The conflict of interest and paid editing rules, and what happens when they're ignored.",
                          "How to write an edit request that editors will act on.",
                          "What to do when an article says something you don't like."]},
                {"h2": "What your team gets",
                 "p": ["A session, online or in person, and a one-page internal Wikipedia policy that your team can adapt.",
                       "<!-- BEFORE LAUNCH: state the session length (for example 90 minutes) and the price. -->"]},
            ],
            cta={"heading": "Book a session",
                 "note": "Tell us the team size and whether you want it online or in person.",
                 "href": "/contact", "label": "Get in touch"},
        ),
    },

]
