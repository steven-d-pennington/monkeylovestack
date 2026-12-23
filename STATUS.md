# Status

The one place that says where this project stands. Update the handoff block at the end of every session. A new agent with no chat history must be able to carry on from this file alone.

## Handoff

- **Stage:** 08 Launch (Gate 3). Steven picked the launch page from round 4 (D-011): Floating cards with the particle cloud. Waiting on his sign-off to open the launch PR into `main`.
- **Current state:** Branch `claude/launch-calling-card` (contains PR 1 and the SEO branch; `main` is its ancestor). `/` is the final page, `launched: true`, the round 4 versions are deleted. Contact is Calendly only.
- **Last successful command:** typecheck, lint, vitest (12) and `npx playwright test` (40 passed, 2 skipped) on `claude/launch-calling-card`. `check:factory` fails only on the open sign-off items in `docs/launch-checklist.md`, by design.
- **Next safe action:** After Steven approves, tick his items in `docs/launch-checklist.md`, commit, run `npm run evidence`, open the PR into `main`. After he merges, run `npm run verify:deploy` and the browser tests against www, then tick the after-merge items.
- **Blockers:** Steven's launch sign-off.

## Addresses

| What | Address |
|---|---|
| Review (not indexed; Vercel preview of the `redesign` branch, Vercel login needed) | https://monkeylovestack.spennington.dev |
| Production (old site until Gate 3) | https://www.monkeylovestack.com |

## Waiting on the client

| Question | Options | Our recommendation so far | Asked on |
|---|---|---|---|
| | | | |

## Waiting on Steven

| What | Why | Since |
|---|---|---|
| A photo of Steven for the About section | Round placeholder in the About section | 2026-11-29 |
| Launch sign-off on the final preview | Gate 3; `check:launch` stays red until then | 2026-12-23 |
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
