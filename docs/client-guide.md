# Client guide

For Steven, who is the client for his own site. Plain steps; no code needed.

## Changing words

- The page's words live in `content/site.json` (intro, services, About, contact) and `content/home.json` (headings, the big sentence, the agents callout, How it works, How I work, tools).
- The work section lives in `content/work.json`; screenshots live in `public/work/`.
- Easiest path: tell an agent what to change. It edits those files, runs the checks and opens a pull request. You merge it, and the site updates in about a minute.

## What the site does today

- One page, www.monkeylovestack.com. The contact form at the bottom emails you from your own Gmail, to your Gmail, the same way Grandma Cat's site does. Hit Reply to answer the person directly, when they gave an email.
- Nothing is stored on the site. If messages stop arriving, the app password was probably revoked (changing your Google password does that): make a new one and update `SMTP_PASSWORD` in Vercel.
- Vercel Analytics shows visits in the Vercel dashboard.

## Coming next (after launch)

- Pages for each project and notes. See `docs/features.json`.
