# Decisions

Newest first. Who decided, when, in whose words, what changed, and what was deliberately not done. Never rewrite a closed decision: add a new one that supersedes it. Open questions for the client live in `STATUS.md`.

## D-017 A page per project for search (2026-12-25)

- **Decided by:** Claude, after Steven asked for SEO as the next piece of work ("SEO is the next thing, I think. For sure.").
- **Decision:** The live site was one URL, so it could only ever rank for one thing. `/work` and `/work/<slug>` now give each shown project its own page with its own title, description and structured data, drafted in Steven's voice from each repo's README and the existing site copy (draft for his edits). Copy lives in `content/work.json`, not a `content/work/` folder as F-002 imagined, so F-002 stays `todo` until its wording is settled. Fraunces (unused Front porch font) dropped and Nunito no longer preloaded.
- **Review:** an independent Opus review checked every claim against the READMEs; unsupported lines were cut, and Nugget is now described as a "voice capture app" (its README says no account or payment is needed).
- **Not done:** no claims beyond the READMEs and approved site copy; no medical claims for Violytic; no LinkedIn link until Steven gives the address; local search still waits on his answer.

## D-016 Use case examples as a tabbed Ideas section (2026-12-25)

- **Steven, 2026-12-23:** "We might want to think about putting some more use case examples and stuff up there." On 2026-12-24 he said yes to drafting them.
- **Decision (Claude):** one section, "What could this look like for you?", right after the services story: six kinds of business as tabs, each with the headache, three things Steven would build, an example screen drawn with blocks and generic labels, and a "Talk to me about this" button that picks the matching kind in the contact form. Tabs instead of six cards keep the page short (Steven found the middle too spread out). The lead and a note under each screen say these are ideas, not past clients. Three ideas carry a "Real example" line about Grandma Cat's site (her product desk, CannaSecond, the morning digest), for Steven to confirm. The copy is a draft for his approval.
- **Approved by Steven, 2026-12-24 (Pacific):** "we did the examples. I like those, so I think PR6 is good to merge." Read as covering the copy and the three real examples, which were in the preview he judged.
- **Screens build with movement only, no fade:** they contain text, and axe caught low contrast mid-fade once.

## D-015 Contact form sends through Gmail, like Grandma Cat's site (2026-12-24)

- **Steven, 2026-12-24:** "Can we set it up the same way we set up Grandma Cat's form? I don't think we're going to resend or anything for that."
- **Decision (Claude):** Resend is dropped (this replaces D-014's sending choice and the factory default in `.factory/playbook/tools.md`). The form sends from Steven's own Gmail to itself over SMTP with a Google app password, the same small Node `tls` client Grandma Cat's site uses (`apps/site/api/_lib/smtp.js` there), ported to `src/lib/smtp.ts`. No email service and no new dependency. Vercel holds `SMTP_USER` and `SMTP_PASSWORD` (optionally `CONTACT_TO`); the repo never does. Replies go to the sender through `Reply-To`.
- **2026-12-24, Steven:** reuse Grandma Cat's app password. He added it in Vercel as `ORDER_SMTP_USER` and `ORDER_SMTP_PASSWORD` (her names). The password is a Sensitive variable, which Vercel can't rename, so the site reads either name, `SMTP_*` first (`smtpSettings` in `src/lib/smtp.ts`). `CONTACT_TO` is set to Steven's Gmail so messages reach him whichever account sends.
- **Tests:** a local SMTP stand-in (`e2e/mock-smtp.mjs`) over plain TCP; the client refuses plain SMTP to any host but this machine.

## Open

*None.*

## Closed

### D-014: A contact form that emails Steven replaces Calendly (2026-12-23)
- **Asked by:** Steven, after launch: "I really want to take off that Calendly invite thing. It's outdated. Can we just put a contact me form up there that sends to my Gmail account?" He asked for the kind of project, a brief description if they want, and contact information.
- **Decision (Claude):** Calendly is gone from the site, and F-004 (optional call) is cut. The form is a Next.js server action that sends through Resend's API with `fetch`, no new dependency. It uses Resend's shared sender `onboarding@resend.dev`, which may only send to the account owner's address. That's exactly this use, and it needs no DNS change. Steven's address and the key live in Vercel (`CONTACT_TO`, `RESEND_API_KEY`), never in the public repo. Spam protection is a hidden field plus a minimum fill time. Bots get a fake "sent" and nothing is emailed. Turnstile can come later if spam gets through.
- **Tests:** browser tests send to a local stand-in for Resend (`e2e/mock-resend.mjs`), never to the real service, and skip sending when pointed at a deployed address.

### D-013: Gate 3, launch sign-off (2026-12-23)
- **Decided by:** Steven, on the card "Is this version ready to go live today?": "Yes, set it up to go live". This covers the preview at commit 2dadfe9, including the agents callout wording (D-012).
- **Decision:** Open the launch pull request from `claude/launch-calling-card` into `main`, squash-merged by Steven.
- **Same day, before the merge:** Steven asked that the Grandma Cat entry not mention order requests ("we don't really do order requests"). The entry now says what the site is about with no ordering or request wording.
- **Also before the merge:** Steven found the arcade image "looks terrible" and asked for a collage of Angry Curds, Monkey LoveDrift, Monkey LoveSwing and Monkey LoveFly. `public/work/arcade-collage.webp` uses in-game shots from the arcade's own pages (`steven-game-arcade/public/assets/art`) plus a fresh LoveFly capture from a local run of the game. No shot shows Stack with an arm straight out.

### D-012: "Thirty years of experience, multiplied" callout (2026-12-23)
- **Asked by:** Steven: he wants to call out how he builds with agents, "I've trained all my agents on all of my knowledge over the last 30 years of my career, and they work just like I do", while making clear he is always in the loop "guiding and orchestrating everything".
- **Decision:** A navy section between Work and How it works, with a small diagram (him on top, plan/build/test/review agents, then the project). Wording drafted by Claude and not yet approved by Steven. The statement, About and principles no longer repeat the crew-of-agents line.

### D-011: Launch home page is a combination from round 4 (2026-12-23)
- **Decided by:** Steven: "I like the particle cloud effects, but I like the floating cards, the rest of it. ... So kind of a combination of those two."
- **Decision:** `/` keeps the Floating cards page (floating chips that lean with the mouse, sticky services story) with the particle cloud behind the hero. The other four versions, `/directions` and the unused background and scroll code are removed.
- **Day job wording:** Steven asked for no specifics about his day job and no industry, only "that in my day job, I handle and maintain infrastructure and code for, a SaaS company that is #2 in its field ... and handles millions and millions of requests every single day." The site names no industry and no employer.

### D-010: Round 4, five versions of the Calling card home page (2026-12-23)
- **Asked by:** Steven, on the motion preview: the sideways services band "looks a little cheesy"; drop the "4 kinds of projects" numbers but keep the callout on how long he has done this and what he does; add automations; less white space in the middle; "a really nifty background that is reactive to my mouse"; "dial up the scroll effects"; "put together 5 more examples". Also: draw content from his GitHub and LinkedIn.
- **Decision (Claude):** the five versions share one page (`src/components/system/Home.tsx`) and differ only in background and scroll style: particle cloud + cascade, circuit board + stacking cards, cloud glow + sideways work gallery, flowing lines + hero zoom, floating cards + sticky story. They live at `/directions/*` while `launched` is back to `false`; `/` shows version 1 until Steven picks. The canvas backgrounds read their colors from tokens at run time, pause off screen and draw one still frame for reduced motion.
- **Content:** new About, statement and principles come from his public GitHub profile README (cloud architect, disaster recovery, legacy systems, AI agents, demo first). LinkedIn refused automated reading. The README says "20+ years"; the site says 30, as Steven said. Steven to confirm the new claims.

### D-009: Calling card is the home page; launch for the newsletter (2026-12-23)
- **Decided by:** Steven, who chose "Calling card" on the question "Which look should become the monkeylovestack.com home page for launch?" (2026-12-23). He asked earlier that day to get the site up quickly because Grandma Cat's newsletter links to it.
- **Decision:** `/` uses the `card` theme from design system v1. The other looks and `/design-system` are pre-launch only. The 3D Stack, Clubhouse styles and the circuit-heart mark stay in the code unused for now.
- **For launch, by Claude (Steven can change any):** contact is "Book a call" through Calendly until the real form (F-003) is built; Grandma Cat is shown first in the work section (Steven, 2026-12-23: "Yes, cat is definitely okay being named as a client"; this settles D-007, and the brief's order applies), pictured by the Canna Second opening screen from a local build of her site; the About photo is left out. Steven then supplied "30 years of experience" and the spelling "CannaSecond" (one word), and asked to "really make it pop" with scroll effects; the motion layer is `src/styles/motion.css`, fully readable without it (`e2e/motion.spec.ts`).

### D-008: Round 3 home page mockups on design system v1 (2026-12-23)
- **Decided by:** Steven asked for it (the giant Stack is too big; go back towards the original logo; aim at websites and storefronts; 3 or 4 mockups; a real design system). Choices below by Claude.
- **Decision:** Four looks, each carrying one Grandma Cat newsletter banner onto the site: Hello Stack (D), Poster (C), Calling card (E, Steven's newsletter pick), Front porch (A). All four use one token-based design system (`docs/design/design-system.md`). The logo is Steven's original art file (Stack hugging the circuit cloud) beside a stacked "Monkey / LoveStack" name; Stack appears at most once per screen at a modest size. The 3D Stack stays on the Clubhouse `/` until Steven picks.
- **Waiting on Steven:** which look becomes `/`.

### D-007: Showcase order while Grandma Cat's permission is pending (2026-11-29)
- **Decided by:** Claude, on the advice of two independent design reviews; Steven to confirm. (D-006 is taken by the SEO pull request.)
- **Decision:** Brief decision 9 put Grandma Cat's shop first. While her entry is a placeholder it goes third (Nugget, Violytic, family shop, Arcade), because opening the work with an empty frame tells a visitor "nothing here yet". When she says yes and her screenshot exists, move her back to first in `content/work.json`.

### D-006: Search setup: Organization schema, noindex everywhere but launched production (2026-11-29)
- **Decided by:** Claude, after an independent review; inside brief F-008. Plan doc for Steven: https://claude.ai/artifact/9qfhXjbSvR7Yo7jBVBQpjj. Rules for agents: `docs/seo.md`.
- **Decision:** One rule, `src/lib/indexable.ts`: indexable only when `launched` and on the production Vercel deployment; previews and the review address stay noindex after launch, and production `*.vercel.app` addresses redirect to www. Structured data is Organization + Person + WebSite, not ProfessionalService, because Google requires an address for LocalBusiness types and we have none. The share image font (Fredoka, OFL) and the Stack still are bundled in `src/assets/` so builds need no network.
- **Not done:** no address, phone, ratings or `sameAs` links until Steven supplies them; no Google Business Profile or Search Console (Steven's accounts, at launch). Open: whether Steven wants local search (STATUS.md).

### D-005: Clubhouse is the look; Gate 2 passed (2026-11-29)
- **Decided by:** Steven, after round 1: "I think let's go with the first look, the Clubhouse. Let's work on that. Kind of I kind of like that color scheme. I'm cool with the way you spelled out monkey and then love Stack there. Even though I did want them like stacked on top of each other, but that works okay for now."
- **Changes he asked for:** Stack must not stand with an arm straight out ("kind of looks like a Heil Hitler thing"); add "nice like advanced effects, like scroll effects... something that makes it really look like I do modern work, but it's professional, not like sloppy."
- **Decision:** Clubhouse is rebuilt as the real home page at `/`, its tokens moved to `:root`; Workshop, Blueprint, `/review` and the picks code are deleted. Stack appears only with relaxed arms (the live 3D model in the hero, the still render elsewhere). The inline mark stays in the header; the stacked layout appears in the footer.
- **Liked vs approved:** he approved the direction, not final copy or the effects; those come back to him on the review address.
- **Overnight autonomy (same night):** Steven asked for independent agent judges to review and refine the site and looks while he slept, "use your best judgment".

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
