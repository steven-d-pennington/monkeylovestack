# Runbook

## How a change goes live

1. A pull request into `main`. Run `npm run evidence` on the committed branch and paste the block.
2. Steven squash-merges it. Vercel builds `main` and serves it on www.monkeylovestack.com (the bare domain redirects to www).
3. Confirm: `npm run verify:deploy` checks that `/version.json` on the live site shows the merged commit. Then `E2E_BASE_URL=https://www.monkeylovestack.com npm run test:e2e`.

## Rolling back

- Vercel dashboard, project `monkeylovestack`, Deployments: pick the last good production deployment and choose "Instant Rollback". Then revert the bad commit on `main` with a pull request so the next deploy does not bring it back.

## Where things are

- Hosting: Vercel project `monkeylovestack` (team steven-penningtons-projects). Production deploys from `main`; every other branch gets a preview that needs a Vercel login.
- Domains: www.monkeylovestack.com and monkeylovestack.com are on the Vercel project. DNS was already pointing at Vercel before launch.
- Secrets: `RESEND_API_KEY` and `CONTACT_TO` in Vercel (Production and Preview) for the contact form. `.env.example` lists names only.
- Contact form not arriving: check Vercel runtime logs for `contact form:` lines, then the Resend dashboard. The site answers "Sorry, that didn't send" whenever Resend refuses or a variable is missing.
- Arcade: a separate Vercel project at arcade.monkeylovestack.com.
