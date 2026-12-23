import { expect, test } from "@playwright/test";

// The home page's motion layer (Steven, 2026-12-23: "make it pop", but "professional,
// not like sloppy"). Whatever the motion does, the page must read fully without it.
test.describe("motion layer", () => {
  test("with reduced motion everything is at rest and fully readable", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const first = page.locator(".ds-word").first();
    const last = page.locator(".ds-word").last();
    const ink = await page.locator(".ds-statement").evaluate((el) => getComputedStyle(el).color);
    await last.scrollIntoViewIfNeeded();
    expect(await first.evaluate((el) => getComputedStyle(el).color)).toBe(ink);
    expect(await last.evaluate((el) => getComputedStyle(el).color)).toBe(ink);
    expect(await page.locator(".ds-tilt").evaluate((el) => getComputedStyle(el).transform)).toBe("none");
    expect(await page.locator(".ds-progress").evaluate((el) => getComputedStyle(el).display)).toBe("none");
  });

  test("the years counter lands on 30 once it is on screen", async ({ page }) => {
    await page.goto("/");
    const counter = page.locator(".ds-count-up").first();
    await counter.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 200));
    await expect.poll(() => counter.evaluate((el) => getComputedStyle(el).getPropertyValue("--num").trim())).toBe("30");
    await expect(page.locator("#top").getByText("30 years building software")).toBeAttached();
  });

  test("the example store has settled flat once the hero is scrolled past", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, window.innerHeight));
    await expect.poll(() => page.locator(".ds-tilt").evaluate((el) => getComputedStyle(el).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  });
});
