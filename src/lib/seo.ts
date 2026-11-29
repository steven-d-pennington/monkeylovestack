import factory from "../../factory.json";

/**
 * Search and sharing basics in one place: the canonical address, the default
 * title and description, and the list of pages the sitemap publishes.
 * Strategy and keyword map: docs/seo.md.
 */

/** Canonical address. Always www (the apex redirects there, see next.config.ts). */
export const siteUrl = factory.deploy.production.replace(/\/$/, "");

export const brandName = factory.client.name;
export const ownerName = "Steven Pennington";

/** Under 60 characters so it is not cut off in results. */
export const defaultTitle = `${brandName}: websites and apps for small businesses`;

/** About 150 characters: what he does, who for, and the one thing that sets him apart. */
export const defaultDescription =
  "Steven Pennington builds websites and apps for small businesses and large companies, and helps them put AI to work. Every project quoted after a chat.";

/**
 * True only where search engines should index: the site is launched (factory.json)
 * and this is the production deployment. Vercel previews and the review address
 * (a branch domain) stay noindex even after launch. Local builds follow `launched`.
 */
export function isIndexable(launched: boolean = factory.launched, vercelEnv = process.env.VERCEL_ENV): boolean {
  if (!launched) return false;
  return vercelEnv === undefined || vercelEnv === "production";
}

export const indexable = isIndexable();

/** Absolute URL for a site path. */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? siteUrl : `${siteUrl}${clean}`;
}

export type SitePage = {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

/**
 * Every public page the sitemap lists. Add each new page here when it is built
 * (and to e2e/routes.ts). Pre-launch pages (/review, /directions) never go here.
 */
export const sitePages: SitePage[] = [{ path: "/", changeFrequency: "monthly", priority: 1 }];

/**
 * Metadata for one page: its own title, description and canonical address.
 * Every page exports `metadata = pageMetadata({...})` (or returns it from
 * generateMetadata). The root layout supplies the defaults and the share image;
 * canonical is set per page so a child page never points at the home page.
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
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    // openGraph replaces the layout's object rather than merging, so repeat the shared fields.
    openGraph: { type: "website" as const, siteName: brandName, locale: "en_US", url: path, title: shareTitle, description },
    twitter: { card: "summary_large_image" as const, title: shareTitle, description },
  };
}
