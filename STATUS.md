# Status

The one place that says where this project stands. Update the handoff block at the end of every session. A new agent with no chat history must be able to carry on from this file alone.

## Handoff

- **Stage:** 09 Live. Launched 2026-12-23: PR 3 squash-merged into `main` (`6c767d5`), and www.monkeylovestack.com serves it.
- **Current state:** One page: Calling card with the particle cloud, floating cards, sticky services story, the agents callout, the work (Grandma Cat's CannaSecond, Nugget, Violytic, an arcade collage) and Calendly "Book a call".
- **Last successful command:** typecheck, lint, vitest (12), `npx playwright test` (40 passed, 2 skipped) on the launch branch; live `/version.json` shows `6c767d5`.
- **In progress:** contact form replacing Calendly (D-014) on branch `claude/contact-form`. It sends through Steven's Gmail with an app password, like Grandma Cat's site (D-015). It needs `SMTP_USER` and `SMTP_PASSWORD` in Vercel, then a test message.
- **Next safe action:** Run the browser tests against www from a machine that can reach it, then tag `v1.0.0`. Then more use case examples (Steven, 2026-12-23: "We might want to think about putting some more use case examples").
- **Blockers:** None. Cloud sessions can't reach the live domain (network policy), so the live browser tests need a local run.

## Addresses

| What | Address |
|---|---|
| Review (not indexed; Vercel preview of the `redesign` branch, Vercel login needed) | https://monkeylovestack.spennington.dev |
| Production (live since 2026-12-23) | https://www.monkeylovestack.com |

## Waiting on the client

| Question | Options | Our recommendation so far | Asked on |
|---|---|---|---|
| | | | |

## Waiting on Steven

| What | Why | Since |
|---|---|---|
| A Google app password, then `SMTP_USER` and `SMTP_PASSWORD` in Vercel (Production and Preview) | The contact form can't send without them (D-015) | 2026-12-23 |
| A photo of Steven for the About section | Round placeholder in the About section | 2026-11-29 |
| Local search: name a city or region you serve, or stay remote-only (default) | A named area plus a Google Business Profile is the biggest lever for "near me" searches (D-006, `docs/seo.md`) | 2026-11-29 |
| | |

## Backlog

Ideas that are not in the brief. They stay here until Steven prices them as a change order.

## History

Newest first. One or two lines per session: what changed, the pull request, what was verified. When this passes about 150 lines, move the oldest entries word for word to `docs/status-archive/<first-date>_<last-date>.md` and leave a pointer.

- 2026-12-23: Motion layer after Steven's "make it pop": self-building hero store that tilts flat on scroll, services ticker, word-fill statement with a 30-year counter, spotlight cards, work shots that open up, progress bar, footer wordmark; 30 years and CannaSecond in the copy. 40 browser tests pass.
- 2026-12-23: Launch prep: Calling card as `/`, `launched: true`, SEO basics merged in, original-logo share image, launch checklist. 34 browser tests pass.
- 2026-12-23: Round 3: design system v1 and four home page mockups tied to the Grandma Cat newsletter banners. 70 browser tests pass.
- 2026-11-29: Overnight polish with independent judge reviews (design, motion, art director, QA): matched 3D poster, service glyphs, navy footer, real Nugget and Violytic shots, anchor and short-screen fixes. 22 browser tests pass.
- 2026-11-29: Gate 2: Steven picked Clubhouse. Rebuilt as `/` with scroll effects and a live three.js Stack; other looks, `/review` and picks code removed.
- 2026-11-29: Existing repo adopted into the factory on `redesign`: factory template 0.2.0 replaces the old two-page app (still live on `main`). Mockup round 1 built. Verified: gate and browser tests pass locally; pages looked at 390 and 1440 wide.
