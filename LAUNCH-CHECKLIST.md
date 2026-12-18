# What the site still needs from you

Everything here is a blank only you can fill. The site builds and runs without
them; these are the places where it currently says less than it should, or where
the spec left a decision to you.

Answer them in one pass and they can all be applied together. Where a question
has an obvious cheap answer, it is given as a default you can just say yes to.

Each item is also marked in the code. `grep -rn "BEFORE LAUNCH" app components content lib`

---

## 1. Prices — the biggest gap

`/pricing` is a top-level menu item. A visitor who clicks it today gets the
reasoning behind the price but no figures. The service pages are the same.

| Where | What is needed |
|---|---|
| `/services/notability-assessment` | Is the assessment **free**, or does it cost something? |
| `/services/notability-assessment` | Turnaround, e.g. "five working days" |
| `/services/wikipedia-page-creation` | Starting price, and **how many resubmissions the fee covers** |
| `/services/wikipedia-page-corrections` | Price — per request, or per project? |
| `/services/wikipedia-monitoring` | Monthly fee |
| `/services/wikipedia-training` | Session length (e.g. 90 minutes) and price |
| `/who-we-help/nonprofits` | Reduced rate for nonprofits, or no? |
| `/pricing` | The list above, gathered, plus payment terms |
| `/pricing` | What happens **if a draft is declined** — further attempts included? refund? |
| Home page | The assessment line ends with either "It's free." or the price |

For reference, published competitor figures: audit from $700, page creation from
$2,000, editing from $1,600, agency projects into five figures. Our own cost
guide sets these out with sources.

**If you would rather not publish figures at all**, that is a legitimate choice —
say so and the pages will be written to say "priced after the assessment" in
plain terms instead of leaving blanks.

---

## 2. Required by Wikipedia's rules — not a preference

This one is different from the rest. It is an obligation, not a decision.

Wikipedia's paid-contribution policy says, word for word:

> Paid editors must provide links to the user page(s) of their Wikipedia
> account(s) on each website on which they advertise, solicit or obtain paid
> editing services.

And the reverse: each of those user pages must link back to this site.

**What is needed:** the Wikipedia username of every person who will edit for
Mainspace Advisory, and their user page updated to name the firm.

This is separate from the earlier decision not to put usernames in the team
bios. That decision was about presentation, and it stands — none of the
competitors we looked at show usernames in their copy. But none of them link a
user page either, which makes them non-compliant rather than a model to follow
here. For a firm whose whole pitch is that it follows the rules, this is the one
gap that undercuts the pitch.

It only bites once paid work is taken on. Volunteer editing needs none of it.

---

## 3. About you

| Where | What is needed |
|---|---|
| `/about` | Two or three sentences on the founder: when you started editing Wikipedia, what you have worked on, why you started the consultancy |
| `/about` | A "Where we work" line: city, country, and the languages you work in |
| Home, `/about`, `/portfolio` | Name, and the year you started editing — the credential competitors lead with ("Wikipedia editor since 2012") |

---

## 4. Contact and response

| Where | What is needed |
|---|---|
| `/contact` | ~~Phone number~~ Done: calls +1 (732) 610-5767 ext. 800, WhatsApp +1 (712) 414-0542, set once as `PHONE` and `WHATSAPP` in `lib/site.ts` |
| `/contact` | Office hours and time zone |
| Notability form | Reply time, e.g. "We'll reply within two working days" |
| Footer | Registered company name, number and address — only if you want them shown |

---

## 5. One thing to confirm, not supply

The FAQ currently answers **"Do you work on Wikipedias in other languages?"**
with:

> "Not at the moment. We work on English Wikipedia only."

The spec writer guessed that. It reads as a definite answer, so if you do take
work in other languages it is turning that work away. Confirm it or replace it.

The FAQ answer to **"How long does it take?"** also needs the assessment and
drafting durations once section 1 is settled.

---

## 6. Legal — a lawyer, not us

The forms collect a name and an email address, so in most countries a privacy
policy is a legal requirement rather than a nicety.

- Privacy policy
- Terms of service

The content spec deliberately does not draft these, and neither have we: a
generic version can be wrong in ways that matter. Once they exist, the footer's
Legal column is uncommented in `lib/site.ts` and they are linked.

---

## 7. Not content — two decisions

- **The GitHub repository is public.** Anyone can read the source, this file
  included, which lists exactly what is not yet settled. One setting change.
- **`legacy/`** holds the previous static site, 2.2 MB. It is not deployed and
  does no harm. Keep it as a record, or delete it.

---

## Already settled — here so nobody reopens them

- **No proof section on the home page.** The spec says to leave it out rather
  than run a thin or invented one. It stays out until there is a real client
  quote, in writing, with permission.
- **No usernames in the team copy.** Decided after looking at what Beutler Ink,
  WhiteHatWiki and Wikiconsult actually publish. Does not affect section 2.
- **The AfC statistics.** 68% declined, 15% of business drafts approved, 6% of
  tech company drafts, notability behind 57% of declines. All four were checked
  against Lumino's report itself on 16 December 2026 and all four hold. The
  source was credited to "Wikify", which is Lumino's newsletter rather than the
  firm; that is corrected and linked. Do not convert "68% declined" into "32%
  approved" — the real approval rate is 27%.
- **Academic notability wording.** Checked against WP:NPROF the same day. Eight
  criteria, any one is enough, and it is an alternative to the general
  notability guideline rather than an extra hurdle.
