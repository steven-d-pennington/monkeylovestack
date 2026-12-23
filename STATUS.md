# Status

The one place that says where this project stands. Update the handoff block at the end of every session. A new agent with no chat history must be able to carry on from this file alone.

## Handoff

- **Stage:** 08 Launch (Gate 3). Steven picked Calling card (D-009); launch branch `claude/launch-calling-card` waits on his sign-off
- **Current state:** This is an existing repo (live site on `main`, Feb 2026) adopted into the factory on 2026-11-29. The redesign lives on the long-lived `redesign` branch; `main` stays the live old site until Gate 3. Steven picked Clubhouse (D-005). It is now the home page at `/` with scroll-driven effects and a live 3D Stack; the other looks and `/review` are gone. Showcase screenshots of Nugget, Violytic and Grandma Cat are labeled placeholders.
- **Last successful command:** `npm run check && npm run test:e2e` (48 passed, 2 skipped) on branch `claude/adopt-factory-mockups`
- **Round 3 (2026-12-23):** four looks at `/directions` and the design system at `/design-system`, on branch `claude/home-mockups-r3`. When Steven picks, move that theme and hero onto `/` and retire the others.
- **Next safe action:** Finish judge-reviewed polish of the home page (round 2), then turn the brief's features (F-001 to F-009 in `docs/brief.md`) into `docs/features.json` and build them one PR each (real form with Resend and Turnstile next).
- **Blockers:** None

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
| Ask Grandma Cat if her site can be shown, and how | Her showcase entry stays a placeholder until then | 2026-11-29 |
| Confirm the showcase order (D-007): Grandma Cat third until her permission lands | Brief decision 9 had her first | 2026-11-29 |
| A photo of Steven for the About section | Round placeholder in the About section | 2026-11-29 |
| Years of experience for the About copy | `[years: Steven to supply]` in `content/site.json` | 2026-11-29 |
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
