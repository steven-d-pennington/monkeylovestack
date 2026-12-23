# Client guide

For Steven, who is the client for his own site. Plain steps; no code needed.

## Changing words

- The page's words live in `content/site.json` (intro, services, About, contact) and `content/home.json` (headings, the big sentence, the agents callout, How it works, How I work, tools).
- The work section lives in `content/work.json`; screenshots live in `public/work/`.
- Easiest path: tell an agent what to change. It edits those files, runs the checks and opens a pull request. You merge it, and the site updates in about a minute.

## What the site does today

- One page, www.monkeylovestack.com. Contact is the "Book a call" button, which opens your Calendly.
- No form, no email sending and no stored data, so nothing to look after there.
- Vercel Analytics shows visits in the Vercel dashboard.

## Coming next (after launch)

- The project form that emails you (needs a Resend account and a sending domain), pages for each project, and notes. See `docs/features.json`.
