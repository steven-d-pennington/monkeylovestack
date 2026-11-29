import type { MetadataRoute } from "next";
import { absoluteUrl, indexable, launched } from "@/lib/seo";

/**
 * Before launch: closed to all crawlers (the factory contract, checked by e2e/site.spec.ts).
 * After launch, production: open, with the sitemap.
 * After launch, previews and the review address: open to crawling but noindex by header and
 * meta. A Disallow there would stop crawlers from ever seeing the noindex, and a linked
 * preview URL could still be listed bare.
 */
export default function robots(): MetadataRoute.Robots {
  if (!launched) return { rules: { userAgent: "*", disallow: "/" } };
  if (!indexable) return { rules: { userAgent: "*", allow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
