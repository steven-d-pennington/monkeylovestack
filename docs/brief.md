# Brief: MonkeyLoveStack

- **Status:** Approved by Steven on 2026-11-29 (Gate 1), with one wording change: no "enterprise". No quote: Steven is the client.
- **Tier:** S
- **Sources:** `meetings/2026-11-29.md` (nine-question written interview), `research.md`, `intake.md`

## Purpose

Rebuild monkeylovestack.com as the home of Steven's client work: websites and apps for small businesses, up to larger companies, with AI help as one of the services. Success, in Steven's words: "If I have a couple more clients that are helping augment my income then I will be happy."

## Audience and experience

- **Who:** a small business owner who heard about Steven from someone they trust, a friend of Grandma Cat being the model case. They arrive on a phone, from a text or a mention, to check he is real before getting in touch.
- **Also:** some search visitors over time ("hoping for some definite traffic"). Secondary.
- **What they should feel:** this is a real person who has built real things, from a neighborhood shop to a full app, and he is easy to talk to.
- **What they should do:** look at one or two projects, then send a short project form.

## In scope

- A new home page: who Steven is, what he builds, the showcase, and the project form.
- A showcase with one page per project, starting with Grandma Cat's Extracts (once she agrees), Monkey Arcade, Nugget and Violytic.
- Three services, described plainly: websites, apps, and AI help (setting up AI tools for a business, or running them as a service).
- A short project form that emails Steven. A link to book a call is offered after sending, as an optional next step.
- The Monkey heart mark ("Monkey", blue circuit heart, "Stack") in the header, favicon and share image. Stack the monkey wherever the chosen direction uses him.
- Colors and type drawn from the mark. The current dark violet theme is removed.
- A simple Notes section for write-ups, built but hidden until the first real post exists (see decision 7).
- Search basics: a title and description per page, a sitemap, a robots file, a share image, and the canonical address fixed to www.
- `/workflows` retired with a permanent redirect to the home page.
- Copy drafted by agents in Steven's first-person voice, marked draft until he approves it.
- The repo brought up to factory standard: `AGENTS.md`, `factory.json`, gate scripts, policy and browser tests, `STATUS.md`, `DECISIONS.md`, `LESSONS.md`, `WORKLOG.md`. Next.js and other dependencies updated to clear the 6 audit advisories.

## Out of scope

- Prices of any kind on the site. Every job is quoted after a chat (Steven, answer 8).
- The AI pipelines offer, the workflow gallery, the "Founding Client" offer and the stats bar ("37+ episodes" and so on).
- A CMS or admin screen. New entries are files, added by Steven or an agent in a pull request.
- Client logins, payments, a newsletter or mailing list.
- Final logo artwork. The mockup round uses the sheet as it is; redrawn artwork, if wanted, is a separate job.
- Generated or stock images of Steven or his clients. Missing images are labeled placeholders.
- Changes to the showcased projects themselves.

## Features

| ID | Feature | Acceptance checks |
|---|---|---|
| F-001 | Home page | At 390 and 1440 wide, the first screen shows the mark, one plain statement of what Steven does and one button to the form. No sideways scroll. The page names the three services and links to every showcase project. |
| F-002 | Showcase | `/work` lists every project from `content/work/`. Each project has its own page at `/work/<slug>` with a title, what it is, what Steven did, a screenshot or a labeled placeholder, and a link to the live site. Adding a file to `content/work/` adds a project with no code change. A project marked `published: false` does not appear. |
| F-003 | Project form | The form asks for a name, a way to reach them (email or phone) and a short description. Sending with a missing field shows which one. A sent form shows a confirmation only after the email service confirms. A test message arrives in Steven's inbox (checked by Steven). Spam protection is on. |
| F-004 | Optional call | After the form is sent, the confirmation offers a link to book a call. The link opens Steven's Calendly page. |
| F-005 | Brand | The header shows the Monkey heart mark at every width. The favicon is the circuit heart. Sharing any page shows a share image with the mark. No violet from the old theme remains (a token test checks the palette). |
| F-006 | Services | One section per service (websites, apps, AI help), each a short paragraph in Steven's voice and a link to a matching showcase project where one exists. No prices. |
| F-007 | Notes | `/notes` lists posts from `content/notes/`, newest first, each at `/notes/<slug>`. With no published posts, `/notes` returns 404 and no link to it appears. |
| F-008 | Search basics | Every page has its own title and description. `/sitemap.xml` lists every published page. `/robots.txt` exists. The canonical address is `https://www.monkeylovestack.com`. `/workflows` redirects permanently to `/`. Before launch, the review address is `noindex`. |
| F-009 | About | A short section in Steven's voice: who he is, how he works, that he quotes every job after a chat, and that he is open to a trade for the right project (wording for his approval). |

## Content

| What | Exists? | Who supplies it | By when |
|---|---|---|---|
| Logo | Mockup sheet | Steven (supplied 2026-11-29) | Done |
| Stack the monkey | 3D models in the arcade repo and Drive | Agents render poses from the existing model if the chosen direction uses him | Mockups |
| Home, services and about copy | No | Agents draft, Steven edits on the review link | Mockups, then build |
| Showcase write-ups | No | Agents draft from the repos and live sites, Steven checks facts | Build |
| Showcase screenshots | No | Agents capture from the live sites (Violytic with made-up data) | Build |
| Grandma Cat's permission and any quote from her | No | Steven asks Cat | Before her page is published |
| Enterprise proof (a project, an employer, a credential that can be named) | Unknown | Steven | Brief approval (open question 2) |
| Photo of Steven | Unknown | Steven, optional | Build |

## Constraints

- Never invent a client, a quote, a number or a credential. The old stats bar does not come back unless Steven supplies current, checkable numbers.
- Violytic handles health data: screenshots and descriptions use made-up data only.
- Grandma Cat stays a labeled placeholder until Steven confirms her permission, in his words, with the date.
- The live site stays as it is until Gate 3. The redesign is built on a branch and reviewed at its own address.
- No em dashes in site copy (factory taste rule, enforced by a test).

## Stack

Factory default: Next.js on Vercel. The existing repo and Vercel project are kept, not replaced (Steven: "Even though we've got the actual repo, we can, you know, go from there"). The factory's starter is brought into the existing repo on a `redesign` branch, keeping its history and its Vercel analytics. Content lives in `content/` as one file per entry.

## Accounts and ownership

| Thing | Owner during the project | Owner afterwards |
|---|---|---|
| Domain monkeylovestack.com | Steven | Steven |
| Hosting (Vercel project `monkeylovestack`) | Steven | Steven |
| Repo `steven-d-pennington/monkeylovestack` | Steven | Steven |
| Form email service and spam protection | Steven's accounts | Steven |
| Calendly | Steven | Steven |

## Launch checks specific to this client

- [ ] A real test message from the live form reaches Steven's inbox, confirmed by him.
- [ ] Grandma Cat's page is either approved by her (via Steven) or not published.
- [ ] `/workflows` returns a permanent redirect to `/`.
- [ ] `arcade.monkeylovestack.com` still works after the launch (it is a separate Vercel project on the same domain).
- [ ] The apex `monkeylovestack.com` still redirects to www.
- [ ] Every showcase link opens the live project.
- [ ] Search engines see the new pages: `noindex` is off on production, the sitemap is reachable.

## Open questions

| Question | Who answers | Blocks |
|---|---|---|
| 1. Does Grandma Cat agree to be shown, and with what: name, site link, a quote? | Steven asks Cat | Her showcase page only |
| 2. ~~What can back "enterprise"?~~ Answered 2026-11-29: no "enterprise"; "large companies" allowed, unnamed. | Steven | Done |
| 3. ~~Approve the headline~~ Approved with the brief, 2026-11-29. | Steven | Done |

## Decisions asked once

Steven: answer each, or say "use the defaults". Nothing here is asked again.

| # | Decision | Recommended default | If you choose otherwise |
|---|---|---|---|
| 1 | How do form messages reach you? | Email through Resend to an address you name, with Cloudflare Turnstile against spam | Formspree or similar, or a plain mailto link (more spam, no confirmation) |
| 2 | Analytics | Keep the Vercel Analytics and Speed Insights already on the site | None, or a named service |
| 3 | Who supplies images? | Agents capture showcase screenshots and render Stack from your 3D model; everything else is a labeled placeholder | You supply photos, or we drop Stack |
| 4 | Review rounds | 2, as the factory default, even though you are the client | Unlimited rounds slow the job without a deadline to stop them |
| 5 | Review address | `monkeylovestack.spennington.dev`, pointed at the `redesign` branch of the existing Vercel project | The branch's vercel.app address (needs a Vercel login to view) |
| 6 | Monitoring | None (tier S) | Sentry and an uptime check, a monthly cost |
| 7 | Notes section | Built at launch, hidden until the first real post exists | Leave it out entirely, or launch with a post you write |
| 8 | `/workflows` | Permanent redirect to the home page | Keep the page, or let it 404 |
| 9 | Showcase order | Grandma Cat, Nugget, Violytic, Monkey Arcade: client work first, games last | Your own order |
| 10 | Barter line in About | One light line, "open to a trade for the right project" | Leave barter off the site |

**Answers (Steven, 2026-11-29):** "I like the defaults for the decisions there." All ten defaults stand.

**Open question 2, answered the same day:** "Let's leave enterprise out for now, just because I can't really say, you know, for now. But large companies for sure, like really large companies." The copy never says "enterprise". It may say he has worked with large companies, without naming any.

**Open question 3:** taken as approved with the brief.
