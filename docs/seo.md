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
| Share image | `src/app/opengraph-image.tsx` | 1200x630, mark in Fredoka (bundled in `src/assets/fonts/`, no network at build), colors read from `tokens.css` `:root`. `pageMetadata()` names it on every page, because a page that sets its own `openGraph` stops inheriting it. |
| Icons | `src/app/icon.tsx`, `src/app/apple-icon.tsx`, `src/app/favicon.ico` | The circuit heart (F-005). The .ico is for clients that ask for `/favicon.ico` directly. |
| Structured data | `src/components/seo/JsonLd.tsx`, rendered in the layout | Organization + Person + WebSite. Services come from `content/site.json` offers. Person `sameAs` lists `ownerProfiles` in `src/lib/seo.ts` (GitHub; add LinkedIn when Steven gives the address). Not ProfessionalService: Google requires an address for LocalBusiness types. Never add an address, phone, rating or review Steven has not supplied (unit test). |
| Sitemap | `src/app/sitemap.ts` from `sitePages` | Add every public page to `sitePages` and to `e2e/routes.ts` in the same PR. Google ignores changefreq and priority; give `lastModified` only when the date is real. |
| Robots and noindex | `src/lib/indexable.ts`, used by `src/app/robots.ts`, the layout's `robots` and the `X-Robots-Tag` header in `next.config.ts` | Noindex until `factory.json` `launched` is true, and on every non-production Vercel deployment after (previews, the review address). Before launch robots.txt also disallows everything (factory contract). After launch, previews allow crawling so crawlers can see the noindex; a Disallow would hide it. Production `*.vercel.app` addresses redirect to www. |
| `/workflows` | `next.config.ts` | 301 to `/` so the old page's links are kept. |
| Project pages | `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, copy in `content/work.json` (`pageTitle`, `summary`, `story`, `built`, `tools`) | One page per shown project (not `pending`), each with CreativeWork and BreadcrumbList data, linked from the home page cards ("How I built it") and `/work`. Added to the sitemap and browser tests automatically. |
| Search Console | Steven's Google account | Domain property verified by the `google-site-verification` TXT record in Cloudflare (since July 2025). Submit `/sitemap.xml` there once; Google re-reads it. |
| Fonts | `src/app/layout.tsx` | Only fonts the live theme uses are preloaded (speed). |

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

Local search is the biggest open lever: "web designer near me" results come from Google Business Profiles. If Steven names a service area, set up the profile (his account) and add `areaServed` to the structured data; schema alone does not rank locally. Open question in the PR.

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
