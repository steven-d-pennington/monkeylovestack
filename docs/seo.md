# Search and sharing

How this site gets found. Covers brief feature F-008 plus the light keyword and content plan. Code lives in `src/lib/seo.ts`; this file is the why and the checklist.

## Who we want to reach

1. **The referral** (main audience): someone told about Steven, who searches his name or the studio's to check he is real. They must find the site first, on a phone, and it must load fast. Branded search is the job that matters most.
2. **The searcher** (secondary, slow-burn): a small business owner looking for someone to build a site, an app, or set up AI. Long-tail, plain-language searches, won mostly by the showcase pages and Notes posts over months.

## What is in place

| Thing | Where | Rule |
|---|---|---|
| Canonical address | `siteUrl` in `src/lib/seo.ts`, from `factory.json` | Always `https://www.monkeylovestack.com`. Apex redirects to www (`next.config.ts`). |
| Default title and description | `src/lib/seo.ts`, used by `src/app/layout.tsx` | Title 60 characters or fewer, description 120 to 160 (unit test). |
| Per-page metadata | `pageMetadata({ path, title, description })` | Every page exports it. It sets the page's own canonical so no page points at another. |
| Share image | `src/app/opengraph-image.tsx` | 1200x630, mark in Fredoka, colors read from `tokens.css` `:root`. Used by every page unless a page adds its own `opengraph-image`. |
| Icons | `src/app/icon.tsx`, `src/app/apple-icon.tsx` | The circuit heart (F-005). |
| Structured data | `src/components/seo/JsonLd.tsx`, rendered in the layout | ProfessionalService + Person + WebSite. Never add an address, phone, rating or review Steven has not supplied (unit test). |
| Sitemap | `src/app/sitemap.ts` from `sitePages` | Add every public page to `sitePages` and to `e2e/routes.ts` in the same PR. |
| Robots and noindex | `src/app/robots.ts`, layout `robots`, `X-Robots-Tag` in `next.config.ts` | Closed until `factory.json` `launched` is true, and on every non-production Vercel deployment after (previews, the review address). Same rule in all three places: `isIndexable()`. |
| `/workflows` | `next.config.ts` | 301 to `/` so the old page's links are kept. |

## Checklist for every new page

- [ ] `export const metadata = pageMetadata({ path, title, description })` (or `generateMetadata` for `[slug]` pages).
- [ ] Title says what the page is in plain words, without the brand (the template adds it). Description 120 to 160 characters, written for a person.
- [ ] Exactly one `h1`, as real text. Headings in order.
- [ ] Images through `next/image` with real `alt` text and set sizes. The first big image gets `priority`.
- [ ] Added to `sitePages` and `e2e/routes.ts`.
- [ ] Linked from at least one other page (the home page or `/work`).

## Keyword map

Plain words a small business owner would type. One main phrase per page; no stuffing. Copy rules still apply (no em dashes, no "enterprise", no prices).

| Page | Main phrase | Supporting phrases |
|---|---|---|
| `/` | small business website and app developer | Steven Pennington, Monkey LoveStack, custom websites for small businesses, AI help for small businesses |
| `/work` | websites and apps I've built | small business website examples, app portfolio |
| `/work/<slug>` | the project's name + what it is (e.g. "Nugget voice idea app") | what was built, the problem it solved, stack in plain words |
| Services section (or later `/services/<x>`) | small business website design; custom app development; AI setup for small business | booking site, online shop window, accounts and payments, AI as a service |
| `/notes/<slug>` | one real question per post (see below) | |

Local search is the biggest open lever: "web designer near me" type searches favour businesses with a named service area. Add `areaServed` to the structured data and a Google Business Profile only once Steven names his area (open question in the PR).

## Notes: first posts worth writing

Each answers a question the referral audience actually asks. Agents draft from real projects; Steven edits. No prices, so posts explain what drives effort, not numbers.

1. Do I need a website or an app? (How to tell, with Nugget and a family-shop site as the two ends.)
2. What goes into a small business website, and what it takes to keep it up.
3. Putting AI to work in a small business without hiring anyone (from Steven's own pipeline experience).
4. Case study: building Nugget, from idea to paying users.
5. Case study: a private health tracker that works offline (Violytic, made-up data only).
6. How I work with a crew of AI agents, and what that means for a small budget.

## Off-site, at or after launch (Steven's accounts)

- Google Search Console and Bing Webmaster Tools: verify `www.monkeylovestack.com` (DNS TXT in Cloudflare is easiest), submit `/sitemap.xml`, request indexing of `/`.
- Footer credit links from sites Steven controls: arcade, Nugget, Violytic ("Built by Monkey LoveStack"). Grandma Cat's site only with her OK.
- Same name and link everywhere he has a profile (GitHub, LinkedIn): "Monkey LoveStack" and `https://www.monkeylovestack.com`.
- Google Business Profile, if he serves a local area.

## Speed

Speed on a phone is part of ranking and of the referral's first impression. Targets on the production home page, phone profile: LCP under 2.5 s, CLS under 0.1, INP under 200 ms (Vercel Speed Insights is on). The 3D hero loads after first paint with a static image as the largest paint; only the chosen direction's two fonts ship.
