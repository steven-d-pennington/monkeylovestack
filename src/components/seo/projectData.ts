import { absoluteUrl, brandName, siteUrl } from "@/lib/seo";
import type { Work } from "@/lib/site";

/** Breadcrumb trail for a page below the home page, for search results. */
export function breadcrumbData(trail: { name: string; path: string }[]) {
  const items = [{ name: brandName, path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** One showcase project, credited to Steven. Facts only from content/work.json. */
export function projectData(item: Work) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(`/work/${item.slug}`)}#project`,
    name: item.title,
    description: item.summary,
    genre: item.kind,
    url: absoluteUrl(`/work/${item.slug}`),
    ...(item.image ? { image: absoluteUrl(item.image) } : {}),
    // The live project this case study is about (not sameAs: the write-up and the product are different things).
    ...(item.url ? { about: { "@type": "WebSite", name: item.title, url: item.url } } : {}),
    creator: { "@id": `${siteUrl}/#steven` },
    publisher: { "@id": `${siteUrl}/#studio` },
  };
}
