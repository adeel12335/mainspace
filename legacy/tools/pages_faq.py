# -*- coding: utf-8 -*-
"""FAQ page. Spec section 20. Each question is an H2, plus FAQPage schema."""

import json

from pages_audience import links_card

# (question, answer html). Links follow the SEO plan: each answer points at the
# page that covers the topic in full.
QA = [
    ("Can you guarantee my article gets published?",
     "No, and nobody honest can. Volunteer reviewers decide whether a draft is accepted, and any editor can nominate an article for deletion later. What we can give you is a well-sourced, neutral draft submitted in the open, which is the best chance a draft can have."),

    ("Is paying someone to edit Wikipedia allowed?",
     "Yes, if it's disclosed. Since 2014 the Wikimedia Terms of Use have required paid editors to disclose who pays them. English Wikipedia also asks paid editors to propose changes instead of making them directly. We do both, and our <a class=\"text-link\" href=\"/editing-standards\">editing standards</a> set out how."),

    ("Why don't you just edit my article?",
     "Wikipedia's conflict of interest guideline asks paid editors not to, and editors who ignore it tend to get reverted, then blocked. A sourced request on the talk page is slower, but it's the version that lasts."),

    ("How do I know if I qualify?",
     "The test is whether reliable sources that are independent of you have written about you in some depth. Think newspaper features, books, academic journals and serious trade press. A mention in a list or a quote in someone else's story usually isn't enough. Companies face a stricter version of the test. Our <a class=\"text-link\" href=\"/services/notability-assessment\">notability assessment</a> gives you a straight answer."),

    ("What doesn't count as a source?",
     "Press releases and anything based on them. Your own website, blog and social media. Paid or sponsored articles. Interviews where you're the main source. Directory and database listings. Announcements from the body that gave you an award. Some of these can support a small fact in an article, but none of them can show notability."),

    ("How long does it take?",
     "Wikipedia's review queue decides: sometimes days, often weeks, now and then months. Edit requests on existing articles are usually faster, but there's no fixed timeline."),

    ("What if my draft is declined?",
     "Most drafts are declined at least once, so this is normal. The reviewer gives a reason. If it's something we can fix, like tone or a missing source, we fix it and resubmit. If the reason is notability and no better sources exist, resubmitting won't help, and we'll tell you so. Our guide explains <a class=\"text-link\" href=\"/guides/wikipedia-page-declined-or-deleted\">why drafts are declined or deleted</a>."),

    ("There's something negative in my article. Can you remove it?",
     "If it's wrong, out of date, unsourced or given far more space than the sources justify, we can ask editors to fix it, and they often will. If it's accurate and well sourced, it will very likely stay, and asking to remove it tends to draw attention to it. We'll tell you which case you're in before you pay."),

    ("Once the article is live, do I control it?",
     "No. Nobody owns a Wikipedia article, including its subject. Anyone can edit it. You can always ask for corrections on the talk page, and our <a class=\"text-link\" href=\"/services/wikipedia-monitoring\">monitoring service</a> does that for you."),

    ("Will my name appear on Wikipedia as your client?",
     "Yes. The disclosure rules require us to name the client on the talk page of any article or draft we work on. We'll remind you before anything is posted."),

    ("Can my employee or PR agency just do it?",
     "They can request changes on the talk page, as long as they disclose their connection. They shouldn't edit the article directly. Many of the problems we fix started with a well-meaning staff edit."),

    ("Does a Wikipedia article help with search and AI assistants?",
     "Often, yes. Wikipedia articles rank well in search, search engines use them for the information panels beside results, and AI assistants learn from them. That's a good reason to make sure your article is accurate. It isn't a reason to make it promotional; editors remove that quickly."),

    ("Do you use AI to write drafts?",
     "No. Wikipedia asks editors with a conflict of interest not to use AI chatbots to write their suggestions, and its reviewers are quick to spot machine-written text. Our drafts and edit requests are written by people who have read every source they cite."),

    ("Do you work on Wikipedias in other languages?",
     "Not at the moment. We work on English Wikipedia only."),

    ("Someone emailed offering to publish or \"protect\" my Wikipedia page. Is that real?",
     "Be very careful. Wikipedia has a warning page about exactly this. Reviewers and administrators don't charge to approve or protect articles, and nobody can sell you a guaranteed page. In 2015 one such ring was found running hundreds of accounts. If you're unsure, forward us the email and we'll tell you what we think, free. Our guide covers <a class=\"text-link\" href=\"/guides/wikipedia-scams\">how to spot a Wikipedia scam</a>."),

    ("What does it cost?",
     "See our <a class=\"text-link\" href=\"/pricing\">pricing page</a>. We confirm the price for each project in writing after the notability assessment."),
]


def _strip_tags(text):
    out, keep = [], True
    for ch in text:
        if ch == "<":
            keep = False
        elif ch == ">":
            keep = True
        elif keep:
            out.append(ch)
    return "".join(out)


def _schema():
    data = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q,
             "acceptedAnswer": {"@type": "Answer", "text": _strip_tags(a)}}
            for q, a in QA
        ],
    }
    return ('  <script type="application/ld+json">\n  '
            + json.dumps(data, indent=2, ensure_ascii=False).replace("\n", "\n  ")
            + "\n  </script>\n")


def _body():
    blocks = []
    for q, a in QA:
        blocks.append(
            '          <section>\n'
            '            <h2>%s</h2>\n'
            '            <p>%s</p>\n'
            '          </section>' % (q, a)
        )
    rail = links_card("Read next", [
        ("Do I qualify for a Wikipedia article?", "/guides/do-i-qualify-for-a-wikipedia-page"),
        ("Our editing standards", "/editing-standards"),
        ("How our process works", "/how-we-work"),
    ])
    return (
        '    <div class="section">\n'
        '      <div class="wrap doc-layout">\n'
        '        <div class="article-flow article-flow--qa">\n'
        + "\n\n".join(blocks)
        + "\n        </div>\n\n"
        '          <aside class="rail" aria-label="Next step">\n'
        '            <div class="rail-card rail-card--cta">\n'
        '              <h2>Still unsure?</h2>\n'
        '              <p>Send the best coverage you know of and we\'ll tell you whether an article is realistic.</p>\n'
        '              <a class="btn btn--block" href="/notability-check">Check if I qualify <i aria-hidden="true"></i></a>\n'
        "            </div>\n"
        + rail
        + "          </aside>\n"
        "      </div>\n    </div>\n"
    )


PAGES = [
    {
        "url": "/faq",
        "title": "Wikipedia consulting FAQ | Mainspace Advisory",
        "description": "Straight answers about paid Wikipedia editing, notability, review times, negative content, costs and Wikipedia scams.",
        "trail": [("FAQ", None)],
        "eyebrow": "Questions",
        "h1": "Wikipedia consulting: questions clients ask",
        "lead": "Straight answers about paid editing, notability, review times and what we can and can't promise.",
        "schema": _schema(),
        "body": _body(),
    },
]

# BEFORE LAUNCH, from the spec:
#  - "How long does it take?" should also state how long the assessment and the
#    drafting take, once you have decided those.
#  - "Do you work on Wikipedias in other languages?" is the spec writer's guess;
#    confirm or change it.
