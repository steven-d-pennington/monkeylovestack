# Decisions

Newest first. Who decided, when, in whose words, what changed, and what was deliberately not done. Never rewrite a closed decision: add a new one that supersedes it. Open questions for the client live in `STATUS.md`.

## Open

*None.*

## Closed

### D-004: No "enterprise" in the copy (2026-11-29)
- **Decided by:** Steven: "Let's leave enterprise out for now, just because I can't really say, you know, for now. But large companies for sure, like really large companies."
- **Decision:** The word is banned in `content/copy-rules.json` (a test enforces it). The copy may say he has built for very large companies, unnamed.

### D-003: Analytics only render on Vercel (2026-11-29)
- **Decided by:** Claude.
- **Decision:** Vercel Analytics and Speed Insights stay (brief decision 2) but render only when `VERCEL` is set at build. Elsewhere their scripts 404 and fail the console-error browser test.

### D-002: Adopt the existing repo on a `redesign` branch (2026-11-29)
- **Decided by:** Steven ("Even though we've got the actual repo, we can, you know, go from there") and brief decision 5; branch layout by Claude.
- **Decision:** The repo keeps its history. `main` keeps serving the old site until Gate 3. All redesign work goes into the long-lived `redesign` branch through pull requests, and the review address is a Vercel branch domain on that branch. At launch, `redesign` merges into `main`.
- **Deviation from the factory default:** the factory expects mockups on the pre-launch production deployment of `main`. That would replace the live site, so it does not apply here. Preview deployments need a Vercel login; Steven is the client and has one.
- **Not done:** the old app's code is deleted on `redesign`, not archived; it stays in `main`'s history.

### D-001: Built on the factory defaults (2026-11-29)
- **Decided by:** Steven, by approving the brief at Gate 1.
- **Decision:** Next.js on Vercel, one repo for this client, trunk on `main` with a preview per pull request, Steven merges.
- **Not done:** No exception to the default stack. Record any later exception as its own decision with the reason.
