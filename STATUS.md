# Status

The one place that says where this project stands. Update the handoff block at the end of every session. A new agent with no chat history must be able to carry on from this file alone.

## Handoff

- **Stage:** 08 Launch (Gate 3), paused for round 4. Steven picked Calling card (D-009) and then asked for five livelier versions of it (D-010).
- **Current state:** Branch `claude/launch-calling-card` (contains PR 1 and the SEO branch; `main` is its ancestor). Five versions at `/directions/*`, chooser at `/directions`, design system at `/design-system`. `factory.json` has `launched: false` during this review, so the draft notice shows and the pre-launch pages exist.
- **Last successful command:** `npm run check` and `npx playwright test` (96 passed, 2 skipped) on `claude/launch-calling-card`.
- **Next safe action:** When Steven picks a version, set it on `/` in `src/app/page.tsx`, delete `src/app/directions/*` and `content/directions.json`, set `launched: true`, tick `docs/launch-checklist.md`, run the gate and ask him to approve the launch PR into `main`.
- **Blockers:** Steven's pick, and his confirmation of the new claims about him (D-010).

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
| Pick one of the five round 4 versions | It becomes the launch home page | 2026-12-23 |
| Confirm the new claims about him (D-010) | They come from his GitHub README; LinkedIn could not be read | 2026-12-23 |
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
