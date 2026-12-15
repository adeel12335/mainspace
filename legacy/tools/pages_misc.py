# -*- coding: utf-8 -*-
"""Guides index, Contact and 404. Spec sections 28 and 31.

The guides index is not in the content spec. It exists because the header menu
has a "Guides" item that needs somewhere to point; the copy on it is taken from
each guide's own meta description.
"""

from pages_audience import links_card

GUIDES = [
    ("Do I qualify for a Wikipedia article?",
     "What Wikipedia means by notability, which sources count, which don't, and a quick way to check your own coverage.",
     "/guides/do-i-qualify-for-a-wikipedia-page"),
    ("How to ask for a correction to your Wikipedia article",
     "Why you shouldn't edit your own Wikipedia article, and how to write a talk-page edit request that editors act on.",
     "/guides/how-to-correct-a-wikipedia-article"),
    ("How to spot a Wikipedia scam",
     "Warning signs of Wikipedia page scams, from guaranteed articles to fake administrators, and what to do if you've been approached.",
     "/guides/wikipedia-scams"),
    ("How to create a Wikipedia page for your company",
     "The real steps to a company Wikipedia page: check notability, gather independent sources, disclose your connection, write neutrally and submit for review.",
     "/guides/how-to-create-a-wikipedia-page-for-your-company"),
    ("How much does a Wikipedia page cost?",
     "What Wikipedia page creation really costs, from offers of a few hundred dollars to five-figure agency projects, and what the price should include.",
     "/guides/wikipedia-page-cost"),
    ("Why was my Wikipedia page declined or deleted?",
     "The common reasons Wikipedia declines drafts and deletes pages, what each one means, and what you can do about it.",
     "/guides/wikipedia-page-declined-or-deleted"),
]


def _guide_rows():
    rows = []
    for i, (title, text, href) in enumerate(GUIDES, 1):
        rows.append(
            '        <article class="svc-row reveal">\n'
            '          <span class="svc-row-no" aria-hidden="true">%02d</span>\n'
            '          <div>\n'
            '            <h2>%s</h2>\n'
            '            <p>%s</p>\n'
            '          </div>\n'
            '          <a class="alink" href="%s">Read the guide <i aria-hidden="true"></i></a>\n'
            '        </article>' % (i, title, text, href)
        )
    return "\n".join(rows)


CONTACT_BODY = """    <div class="section">
      <div class="wrap form-page">
        <div class="panel reveal">
          <div class="form-alert" id="form-alert" role="alert"></div>

          <form id="contact-form" novalidate>
            <div class="form-row">
              <div class="field-group" data-field="name">
                <label for="c-name">Name</label>
                <input id="c-name" name="name" autocomplete="name" maxlength="140">
              </div>
              <div class="field-group" data-field="email">
                <label for="c-email">Email <span class="req" aria-hidden="true">*</span></label>
                <input id="c-email" name="email" type="email" autocomplete="email" maxlength="254" aria-describedby="err-c-email">
                <p class="field-error" id="err-c-email">Please add your email so we can reply.</p>
              </div>
            </div>

            <div class="field-group">
              <label for="c-org">Organisation <span class="optional">(optional)</span></label>
              <input id="c-org" name="organisation" autocomplete="organization" maxlength="180">
            </div>

            <div class="field-group">
              <label for="c-topic">What can we help with?</label>
              <select id="c-topic" name="topic">
                <option>New article</option>
                <option>Correction</option>
                <option>Monitoring</option>
                <option>Training</option>
                <option>Something else</option>
              </select>
            </div>

            <div class="field-group" data-field="message">
              <label for="c-message">Message <span class="req" aria-hidden="true">*</span></label>
              <textarea id="c-message" name="message" rows="6" maxlength="4000" aria-describedby="err-c-message"></textarea>
              <p class="field-error" id="err-c-message">Please tell us how we can help.</p>
            </div>

            <div class="form-actions">
              <button class="btn" type="submit">Send message <i aria-hidden="true"></i></button>
            </div>
          </form>

          <noscript>
            <p>This form needs JavaScript. You can write to us at <a class="text-link" href="mailto:contact@mainspaceadvisory.com">contact@mainspaceadvisory.com</a> instead.</p>
          </noscript>

          <div class="done" id="c-done" hidden>
            <span class="done-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m4 12.5 5.5 5.5L20 7"/></svg></span>
            <h2 id="c-done-title" tabindex="-1">Check and send</h2>
            <p>Here is your message. Open it in your email app to send it to us, or copy it and send it yourself.</p>
            <div class="done-preview">
              <label for="c-draft">Message</label>
              <textarea id="c-draft" rows="10" readonly></textarea>
            </div>
            <div class="draft-actions">
              <a class="btn" id="c-send" href="mailto:contact@mainspaceadvisory.com">Open email app <i aria-hidden="true"></i></a>
              <button class="btn btn--ghost" type="button" id="c-copy">Copy</button>
              <button class="link-button" type="button" id="c-edit">Edit details</button>
            </div>
            <p id="c-status" class="status" role="status"></p>
          </div>
        </div>

        <aside class="rail" aria-label="Other ways to reach us">
          <div class="rail-card">
            <h2>Other ways to reach us</h2>
            <p><a class="text-link" href="mailto:contact@mainspaceadvisory.com">contact@mainspaceadvisory.com</a></p>
            <!-- BEFORE LAUNCH: add a phone or WhatsApp number if you want one shown,
                 plus office hours and your time zone. -->
          </div>
{rail}        </aside>
      </div>
    </div>
""".replace("{rail}", links_card("Starting a new article?", [
    ("Start a notability check", "/notability-check"),
    ("Wikipedia consulting services", "/services"),
]))


NOT_FOUND_BODY = """    <div class="wrap section">
      <div class="actions reveal">
        <a class="btn" href="/">Home <i aria-hidden="true"></i></a>
        <a class="btn btn--ghost" href="/services">Services</a>
        <a class="btn btn--ghost" href="/contact">Contact</a>
      </div>
    </div>
"""


PAGES = [

    {
        "url": "/guides",
        "title": "Wikipedia guides | Mainspace Advisory",
        "description": "Plain guides to Wikipedia notability, correction requests, page costs, scams and what to do when a draft is declined or deleted.",
        "trail": [("Guides", None)],
        "eyebrow": "Guides",
        "h1": "Wikipedia guides",
        "lead": "What we would tell you if you called and asked. No sign-up, and nothing held back for a sales call.",
        "body": '    <div class="wrap section">\n      <div class="svc-rows">\n'
                + _guide_rows()
                + "\n      </div>\n    </div>\n",
    },

    {
        "url": "/contact",
        "title": "Contact Mainspace Advisory",
        "description": "Get in touch about a new Wikipedia article, a correction, monitoring or training.",
        "trail": [("Contact", None)],
        "eyebrow": "Contact",
        "h1": "Contact us",
        "lead": "For a new article, the notability check form is the quickest start. For anything else, such as corrections, monitoring, training or a question, write to us here.",
        "body": CONTACT_BODY,
    },

    {
        "url": "/404",
        "title": "Page not found | Mainspace Advisory",
        "description": "That page isn't here. The link may be old, or the address may have a typo.",
        "trail": [("Page not found", None)],
        "eyebrow": "404",
        "h1": "This page isn't here",
        "lead": "The link may be old, or the address may have a typo. Wikipedia editors would call this a red link.",
        "body": NOT_FOUND_BODY,
    },

]
