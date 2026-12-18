# Set up the tawk.to chat widget for mainspaceadvisory.com

Instructions for Claude in Chrome. Paste everything below the line into Claude
in Chrome while you are signed in to tawk.to in that browser.

---

You are setting up the tawk.to live-chat widget for **Mainspace Advisory**
(https://mainspaceadvisory.com), a Wikipedia consultancy. The widget is already
installed on the site. Your job is its appearance, its messages and its saved
replies, then a check on desktop and phone. Work in the tawk.to dashboard at
https://dashboard.tawk.to in this browser.

## Ground rules

- If tawk.to asks you to sign in, stop and ask me to sign in. Never type a password.
- Do not change billing or the plan, buy add-ons (AI Assist, branding removal, hired agents), delete anything, or add or remove agents. If a step needs one of those, stop and tell me what it would cost.
- Change only the property **Mainspace Advisory** (property ID `6b242007f1142243cdef632a`, widget ID `1ka2hq7ff`). If several properties exist, check the ID before changing anything.
- tawk.to moves its menus around. If a setting is not where these steps say, look for it under Administration, then Chat Widget; if you still can't find it, skip it and tell me.
- Write all text exactly as given below. The firm's site makes specific promises, and the chat must not promise anything different.

## 1. Appearance

In Administration > Chat Widget (or Channels > Chat Widget) > Widget Appearance:

1. Theme or primary colour: `#0B50E5`. Text on it: white.
2. If there is a secondary or header colour: `#081E35`.
3. Position: bottom right, on desktop and on mobile.
4. Make sure "Hide widget on mobile" is off, and that the widget shows on all pages.
5. Save.

## 2. Messages

In Widget Content (or Widget Settings > Content), set:

- **Online greeting / header:** `Questions about a Wikipedia page? Ask us here.`
- **Online sub-text:** `A person from Mainspace Advisory replies.`
- **Offline message / away text:** `We're away right now. Leave your email and your question, and we'll reply within a few hours.`
- **Pre-chat form**, if enabled: ask for Name (optional) and Email (required). Nothing else.

Save.

## 3. Saved replies (Shortcuts)

In Administration > Shortcuts (or Canned Responses), add these. Shortcut name first, then the text.

- `/free`  
  The notability assessment is free and comes with no obligation. Send us the best three articles written about the subject (not by them) and we'll tell you in writing whether an article is realistic. You can start here: https://mainspaceadvisory.com/notability-check/

- `/price`  
  A new article starts at $2,000, corrections at $1,600 and training at $2,000. We confirm the exact price in writing after the free assessment, before any paid work starts. Details: https://mainspaceadvisory.com/pricing/

- `/refund`  
  If Wikipedia doesn't accept a new article we write for you, we refund the fee in full. The fee covers up to three resubmissions after a decline. The full terms are here: https://mainspaceadvisory.com/terms/

- `/guarantee`  
  No one can promise what Wikipedia's volunteer reviewers decide, so we don't. What we can promise is your money: a new article that isn't accepted is refunded in full.

- `/time`  
  We reply within a few hours. Wikipedia's own review of a new draft usually takes weeks, often months. This guide explains why: https://mainspaceadvisory.com/guides/how-long-does-wikipedia-approval-take/

- `/disclosure`  
  Wikipedia's rules require paid editors to say who they work for, so if we take on your project, your name will appear on Wikipedia as our client. We always check with you before anything is posted. This is what keeps the article from being deleted.

## 4. AI replies: only if AI Assist is already switched on

Do not switch it on or buy it. If it is already on, open its settings and:

1. Add these pages as its knowledge sources: https://mainspaceadvisory.com/faq/, /pricing/, /terms/, /services/, /how-we-work/, /editing-standards/, and the guides at /guides/.
2. Add these instructions:

   > You answer questions for Mainspace Advisory, a Wikipedia consultancy. Use only the website's pages. Never promise that Wikipedia will publish or keep an article, and never say anything is "guaranteed" except the full refund on a new article that isn't accepted. Quote only the published starting prices; say the exact price is confirmed in writing after the free notability assessment. Never give a timeline for Wikipedia's review. Don't offer to edit an article directly or to remove accurate, well-sourced criticism. If someone asks about their specific case, a price, a refund, a complaint, or anything you are unsure of, ask for their email and hand the chat to a person. Say you are an automated assistant if asked.

3. Save, and set it to hand over to a human when one is online.

## 5. Check it on the site

1. Open https://mainspaceadvisory.com in a new tab and wait about ten seconds (the chat loads after the page).
2. Check the chat bubble is bottom right and blue (`#0B50E5`). Open it, check the greeting text, and send: `Test from setup, please ignore.` Confirm the message appears in the tawk.to dashboard, then close or delete that test conversation only.
3. Make the window narrow, about 390 pixels wide (or use the browser's device toolbar with an iPhone size), reload, and check:
   - the bubble does not cover the blue "Send the check" button in the homepage form, or the "Menu" button at the top;
   - the bubble is fully visible and tappable.
   If it covers either button, set a bottom or side offset in Widget Appearance (try 16 to 24 pixels), save and check again.
4. Repeat on https://mainspaceadvisory.com/contact/ and https://mainspaceadvisory.com/notability-check/.

## 6. Report back

Tell me what you changed, anything you could not find, and anything you skipped because of the ground rules. A screenshot of the site with the chat open, on desktop and at phone width, is the most useful proof.
