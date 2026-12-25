import { absoluteUrl, brandName, defaultDescription, ownerName, ownerProfiles, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Structured data for search engines: who the studio is, who runs it, and what
 * it offers. Only facts Steven has confirmed go here: no address, ratings or
 * reviews until he supplies real ones (brief: never invent a client or number).
 * Organization, not ProfessionalService: Google requires an address for
 * LocalBusiness types. Switch if Steven names a service area (docs/seo.md).
 */
export function siteStructuredData() {
  const org = `${siteUrl}/#studio`;
  const person = `${siteUrl}/#steven`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: brandName,
        url: absoluteUrl("/"),
        description: defaultDescription,
        image: absoluteUrl("/opengraph-image"),
        logo: absoluteUrl("/apple-icon"),
        founder: { "@id": person },
        knowsAbout: ["Website design", "Online stores", "Web development", "App development", "AI automation for small businesses"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          // The services as the home page names them (content/site.json), so the two never drift.
          itemListElement: site.offers.map((offer) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: offer.title, description: offer.body },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": person,
        name: ownerName,
        jobTitle: "Web and app developer",
        worksFor: { "@id": org },
        url: absoluteUrl("/"),
        sameAs: ownerProfiles,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: brandName,
        url: absoluteUrl("/"),
        publisher: { "@id": org },
        inLanguage: "en-US",
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  // JSON.stringify output is safe in a script tag once "<" is escaped.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
