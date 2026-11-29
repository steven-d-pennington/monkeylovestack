import type { MetadataRoute } from "next";
import { absoluteUrl, indexable, siteUrl } from "@/lib/seo";

// Closed to crawlers until launch, and on every preview or review deployment after it.
export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteUrl,
  };
}
