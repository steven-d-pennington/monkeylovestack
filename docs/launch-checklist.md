# Launch checklist

Launch of the Calling card home page (with the round 4 particle cloud and floating cards, D-011) on www.monkeylovestack.com, 2026-12-23, ahead of Grandma Cat's newsletter.
Tick an item only when it is done and you can point to the evidence. Items for Steven stay unticked with his name on them until he confirms. `npm run check:launch` fails while any box is open.

## Content

- [x] No placeholder images and no `[bracketed]` draft text remain. Evidence: `npm run check:launch` content checks; Grandma Cat is named with Steven's OK (2026-12-23), the About photo is left out, and the years line no longer needs a number.
- [x] Steven approved the words on the launch preview. Evidence: Steven, 2026-12-23, on "Is this version ready to go live today?": "Yes, set it up to go live". The day job line is his wording.
- [x] Every photo and graphic has permission to publish: Steven's own logo art, the Stack wave cutout from the Grandma Cat newsletter work, screenshots of his own products (Violytic uses made-up data) and of Grandma Cat's CannaSecond page, which he built for her (named with his OK, 2026-12-23).
- [x] No prices, no "enterprise" (policy test), Calendly link is the one already in `content/site.json`.

## Pages and behavior

- [x] Launching with F-002 to F-007 and F-009 after launch (one page; no project form yet, contact is "Book a call" through Calendly). Evidence: Steven approved this preview to go live, 2026-12-23.
- [x] Every page is listed in `e2e/routes.ts` and the browser tests pass in launch mode (40 passed, 2 skipped: the pre-launch draft notice).
- [x] Looked at the page at 390 and 1440 wide (screenshots in the launch pull request).
- [x] No form on the page, so nothing to send. The project form (F-003) needs a Resend account, a sending domain and Turnstile: a later pull request.
- [x] The 404 page works, `/workflows` redirects to `/` (browser test), the apex redirects to www (`next.config.ts`).

## Search and sharing

- [x] Page title and description written (`src/lib/seo.ts`), browser test checks lengths and canonical.
- [x] Share image (the newsletter calling card with the original logo) and favicon in place.
- [x] `sitemap.xml` exists.
- [x] `factory.json` has `"launched": true`, so `noindex` is lifted on production and pre-launch pages return 404 (browser test).

## Domain and accounts

- [x] www.monkeylovestack.com and monkeylovestack.com are on the Vercel project and verified (Vercel API, 2026-12-23); production deploys from `main`.
- [x] DNS is already live for both (the old site serves from this project today).
- [x] No production environment variables are needed: the site sends no email.
- [x] No email sending, so no SPF or DKIM records.
- [x] `factory.json` has the real address in `deploy.production`.

## Safety

- [x] No secrets in the repo. `.env.example` lists names only.
- [x] No public form, so no spam protection is needed yet.
- [x] Vercel Analytics and Speed Insights, as brief decision 2 says.

## Sign-off

- [x] Steven approved the launch preview on 2026-12-23. Evidence: Steven, 2026-12-23, on "Is this version ready to go live today?": "Yes, set it up to go live".

## After the merge

- [x] The real domain serves the merged commit. Evidence: https://www.monkeylovestack.com/version.json shows `6c767d5` (production, built 2026-12-23 22:27 UTC); Vercel lists that deployment as production. `npm run verify:deploy` itself cannot reach the domain from a cloud session, because the network policy blocks it.
- [ ] Browser tests pass against the live address. Not run yet: cloud sessions can't reach www.monkeylovestack.com. Run `E2E_BASE_URL=https://www.monkeylovestack.com npm run test:e2e` from a machine that can.
- [x] Checked signed out: `/robots.txt` allows crawling (`Allow: /`, sitemap listed), `/directions` returns a client error, and `www` serves the new page with no draft notice. The bare domain redirect is inferred: the Vercel deployment URL answers 308 to www, which is the same host redirect.
- [ ] Tagged `v1.0.0`, after the live browser tests pass.
- [x] `docs/client-guide.md` and `docs/runbook.md` are written.
