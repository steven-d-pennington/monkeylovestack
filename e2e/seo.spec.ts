import { expect, test } from "@playwright/test";
import { siteRoutes } from "./routes";

// F-008 search basics: every real page has its own title, description and
// canonical, a share image, and is listed in the sitemap.
const CANONICAL_ORIGIN = "https://www.monkeylovestack.com";

for (const route of siteRoutes) {
  test(`${route} has its own title, description, canonical and share image`, async ({ page, request }) => {
    await page.goto(route);
    const title = await page.title();
    expect(title.length).toBeGreaterThan(10);
    expect(title.length).toBeLessThanOrEqual(65);

    const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(route === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${route}`);

    const image = (await page.locator('meta[property="og:image"]').getAttribute("content")) ?? "";
    expect(image.startsWith(CANONICAL_ORIGIN)).toBe(true);
    const shot = await request.get(new URL(image).pathname + new URL(image).search);
    expect(shot.status()).toBe(200);
    expect(shot.headers()["content-type"]).toContain("image/png");
  });
}

test("titles and descriptions are not shared between pages", async ({ page }) => {
  const seen = new Map<string, string>();
  for (const route of siteRoutes) {
    await page.goto(route);
    const key = `${await page.title()}|${await page.locator('meta[name="description"]').getAttribute("content")}`;
    expect(seen.get(key), `${route} repeats ${seen.get(key)}`).toBeUndefined();
    seen.set(key, route);
  }
});

test("the sitemap lists every real page at its canonical address", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const route of siteRoutes) {
    const loc = route === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${route}`;
    expect(xml).toContain(`<loc>${loc}</loc>`);
  }
});

test("structured data names the studio and Steven", async ({ page }) => {
  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(raw ?? "{}");
  const types = (data["@graph"] ?? []).map((node: { "@type": string }) => node["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Organization", "Person", "WebSite"]));
});

test("the browser tab shows the circuit heart icon", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
  expect(href).toBeTruthy();
  expect((await request.get(href!)).status()).toBe(200);
});

test("the retired /workflows page redirects permanently to the home page", async ({ request }) => {
  const response = await request.get("/workflows", { maxRedirects: 0 });
  expect([301, 308]).toContain(response.status());
  expect(new URL(response.headers()["location"], "http://x").pathname).toBe("/");
});

test("every shown project has its own page, linked from the home page and the work page", async ({ page }) => {
  const work: { slug: string; title: string; pending: string }[] = JSON.parse(
    (await import("node:fs")).readFileSync("content/work.json", "utf8"),
  );
  const shown = work.filter((item) => !item.pending);
  for (const from of ["/", "/work"]) {
    await page.goto(from);
    for (const item of shown) {
      await expect(page.locator(`a[href="/work/${item.slug}"]`).first(), `${from} links to ${item.slug}`).toBeAttached();
    }
  }
  for (const item of shown) {
    await page.goto(`/work/${item.slug}`);
    await expect(page.locator("h1")).toHaveText(item.title);
    const types = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? "{}")["@type"]));
    expect(types).toEqual(expect.arrayContaining(["CreativeWork", "BreadcrumbList"]));
  }
});
