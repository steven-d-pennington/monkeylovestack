import factory from "../../factory.json";
import { isIndexable } from "./indexable";
import { publishedWork } from "./site";

/**
 * Search and sharing basics in one place: the canonical address, the default
 * title and description, and the list of pages the sitemap publishes.
 * Strategy and keyword map: docs/seo.md.
 */

/** Canonical address. Always www (the apex redirects there, see next.config.ts). */
export const siteUrl = factory.deploy.production.replace(/\/$/, "");

export const brandName = factory.client.name;
export const ownerName = "Steven Pennington";

/** Public profiles that are Steven's, for structured data (sameAs). */
export const ownerProfiles = [
  "https://github.com/steven-d-pennington",
  "https://www.linkedin.com/in/steve-d-pennington",
];

/** Under 60 characters so it is not cut off in results. */
export const defaultTitle = `${brandName}: websites and online stores`;

/** About 150 characters: what he does, who for, and the one thing that sets him apart. */
export const defaultDescription =
  "Steven Pennington builds modern websites, online stores and web apps for small businesses and large companies. Every project is quoted after a chat.";

/** See src/lib/indexable.ts. */
export { isIndexable };
export const launched: boolean = factory.launched;
export const indexable = isIndexable(launched, process.env.VERCEL_ENV);

/** Absolute URL for a site path. */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? siteUrl : `${siteUrl}${clean}`;
}

export type SitePage = {
  path: string;
  /** Only when the date is real (Google ignores a lastmod that is always "now"). */
  lastModified?: string;
};

/**
 * Every public page the sitemap lists. Add each new page here when it is built
 * (and to e2e/routes.ts). Pre-launch pages (/review, /directions) never go here.
 */
export const sitePages: SitePage[] = [
  { path: "/" },
  { path: "/work" },
  ...publishedWork.map((item) => ({ path: `/work/${item.slug}` })),
];

/**
 * Metadata for one page: its own title, description and canonical address.
 * Every page exports `metadata = pageMetadata({...})` (or returns it from
 * generateMetadata). It sets the page's own canonical (so no page points at
 * another) and repeats the shared share-image fields, which Next does not merge.
 */
export function pageMetadata({
  path,
  title,
  description = defaultDescription,
}: {
  path: string;
  /** Without the brand; the layout's template adds " | Monkey LoveStack". Omit on the home page. */
  title?: string;
  description?: string;
}) {
  const shareTitle = title ? `${title} | ${brandName}` : defaultTitle;
  // A page that sets openGraph/twitter stops inheriting the root opengraph-image, so name it here.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: defaultTitle }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    // openGraph replaces the layout's object rather than merging, so repeat the shared fields.
    openGraph: { type: "website" as const, siteName: brandName, locale: "en_US", url: path, title: shareTitle, description, images },
    twitter: { card: "summary_large_image" as const, title: shareTitle, description, images },
  };
}
