# Status

The one place that says where this project stands. Update the handoff block at the end of every session. A new agent with no chat history must be able to carry on from this file alone.

## Handoff

- **Stage:** 04 Mockups, round 1 (see `.factory/playbook/README.md`)
- **Current state:** This is an existing repo (live site on `main`, Feb 2026) adopted into the factory on 2026-11-29. The redesign lives on the long-lived `redesign` branch; `main` stays the live old site until Gate 3. Three directions (A Clubhouse, B Workshop, C Blueprint) and the review page are built with draft copy, the Monkey heart mark and Stack rendered from his 3D model. Showcase screenshots of Nugget, Violytic and Grandma Cat are labeled placeholders.
- **Last successful command:** `npm run check && npm run test:e2e` (48 passed, 2 skipped) on branch `claude/adopt-factory-mockups`
- **Next safe action:** Wait for Steven's picks (Gate 2). Then rebuild the chosen direction as the real home page and turn the brief's features (F-001 to F-009 in `docs/brief.md`) into `docs/features.json` entries F-002 onward (F-001 here is the review page).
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
| Pick a direction on the review page | Gate 2 | 2026-11-29 |
| Ask Grandma Cat if her site can be shown, and how | Her showcase entry stays a placeholder until then | 2026-11-29 |
| Years of experience for the About copy | `[years: Steven to supply]` in `content/site.json` | 2026-11-29 |
| | |

## Backlog

Ideas that are not in the brief. They stay here until Steven prices them as a change order.

## History

Newest first. One or two lines per session: what changed, the pull request, what was verified. When this passes about 150 lines, move the oldest entries word for word to `docs/status-archive/<first-date>_<last-date>.md` and leave a pointer.

- 2026-11-29: Existing repo adopted into the factory on `redesign`: factory template 0.2.0 replaces the old two-page app (still live on `main`). Mockup round 1 built. Verified: gate and browser tests pass locally; pages looked at 390 and 1440 wide.
