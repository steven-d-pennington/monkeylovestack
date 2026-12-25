import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { siteStructuredData } from "@/components/seo/JsonLd";
import { absoluteUrl, defaultDescription, defaultTitle, isIndexable, pageMetadata, sitePages, siteUrl } from "@/lib/seo";
import { rootToken } from "@/lib/tokens";

test("canonical address is https www", () => {
  expect(siteUrl).toBe("https://www.monkeylovestack.com");
  expect(absoluteUrl("/")).toBe("https://www.monkeylovestack.com");
  expect(absoluteUrl("work/nugget")).toBe("https://www.monkeylovestack.com/work/nugget");
});

test("default title and description fit in search results", () => {
  expect(defaultTitle.length).toBeLessThanOrEqual(60);
  expect(defaultDescription.length).toBeGreaterThanOrEqual(120);
  expect(defaultDescription.length).toBeLessThanOrEqual(160);
});

test("only a launched production deployment is indexable", () => {
  expect(isIndexable(false, "production")).toBe(false);
  expect(isIndexable(true, "preview")).toBe(false);
  expect(isIndexable(true, "development")).toBe(false);
  expect(isIndexable(true, "production")).toBe(true);
  expect(isIndexable(true, undefined)).toBe(true);
});

test("each page gets its own canonical and share fields", () => {
  const meta = pageMetadata({ path: "/work/nugget", title: "Nugget", description: "x".repeat(130) });
  expect(meta.alternates.canonical).toBe("/work/nugget");
  expect(meta.openGraph.url).toBe("/work/nugget");
  expect(meta.openGraph.siteName).toBe("Monkey LoveStack");
  expect(meta.openGraph.title).toBe("Nugget | Monkey LoveStack");
  // Next does not merge openGraph/twitter into the layout's, so the share image must be repeated.
  expect(meta.openGraph.images[0].url).toBe("/opengraph-image");
  expect(meta.twitter.images[0].url).toBe("/opengraph-image");
});

test("sitemap pages are unique and never pre-launch pages", () => {
  const paths = sitePages.map((page) => page.path);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths.some((path) => path.startsWith("/review") || path.startsWith("/directions"))).toBe(false);
});

test("structured data invents nothing: no address, ratings or reviews", () => {
  const json = JSON.stringify(siteStructuredData());
  for (const key of ["address", "aggregateRating", "review", "telephone"]) expect(json).not.toContain(`"${key}"`);
  // LocalBusiness types (ProfessionalService) need an address Google can check; we have none.
  expect(json).not.toContain("ProfessionalService");
});

test("share image colors come from the token file", () => {
  const css = readFileSync("src/styles/tokens.css", "utf8");
  expect(css).toContain(`--t-brand-navy: ${rootToken("brand-navy")};`);
  expect(() => rootToken("does-not-exist")).toThrow();
});

test("the sitemap lists the work page and one page per shown project", async () => {
  const { publishedWork } = await import("@/lib/site");
  const paths = sitePages.map((page) => page.path);
  expect(paths).toContain("/work");
  for (const item of publishedWork) expect(paths).toContain(`/work/${item.slug}`);
});

test("project pages have search-ready titles and descriptions, with no banned words", async () => {
  const { publishedWork } = await import("@/lib/site");
  for (const item of publishedWork) {
    expect(`${item.pageTitle} | Monkey LoveStack`.length, item.slug).toBeLessThanOrEqual(65);
    expect(item.summary.length, item.slug).toBeGreaterThanOrEqual(120);
    expect(item.summary.length, item.slug).toBeLessThanOrEqual(160);
    const text = JSON.stringify(item);
    expect(text).not.toContain("\u2014");
    expect(text.toLowerCase()).not.toContain("enterprise");
  }
});

test("Person links to Steven's GitHub and LinkedIn profiles", () => {
  const graph = siteStructuredData()["@graph"] as Array<Record<string, unknown>>;
  const person = graph.find((node) => node["@type"] === "Person");
  expect(person?.sameAs).toEqual([
    "https://github.com/steven-d-pennington",
    "https://www.linkedin.com/in/steve-d-pennington",
  ]);
});
