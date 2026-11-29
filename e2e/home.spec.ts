import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { launched } from "./routes";

const site = JSON.parse(readFileSync("content/site.json", "utf8"));
const work: { title: string; url: string }[] = JSON.parse(readFileSync("content/work.json", "utf8"));

// F-001: the home page says what Steven does, shows the mark, and gets people to the form.
test.describe("home page", () => {
  for (const width of [390, 1440]) {
    test(`first screen at ${width}px shows the mark, the statement and the button to the form`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      // Smooth scrolling is a nicety; this test checks where the button goes, not how fast it glides.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/");
      const viewport = page.viewportSize()!;
      const inFirstScreen = async (locator: ReturnType<typeof page.locator>) => {
        const box = await locator.boundingBox();
        expect(box, "element is rendered").not.toBeNull();
        expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
      };
      await inFirstScreen(page.getByRole("banner").getByRole("img", { name: "Monkey LoveStack" }));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.tagline);
      await inFirstScreen(page.getByRole("heading", { level: 1 }));
      const toForm = page.getByRole("link", { name: site.contact.heading });
      await inFirstScreen(toForm);
      await toForm.click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.locator("#contact")).toBeInViewport();
    });
  }

  test("names the three services", async ({ page }) => {
    await page.goto("/");
    const services = page.locator("#services");
    for (const offer of site.offers) {
      await expect(services.getByRole("heading", { name: offer.title })).toBeVisible();
    }
  });

  test("lists every showcase project and links to each live one", async ({ page }) => {
    await page.goto("/");
    const showcase = page.locator("#work");
    for (const item of work) {
      await expect(showcase.getByRole("heading", { name: item.title })).toBeAttached();
      if (item.url) await expect(showcase.locator(`a[href="${item.url}"]`)).toBeAttached();
    }
  });

  test("the draft notice shows before launch", async ({ page }) => {
    test.skip(launched, "the notice is removed at launch");
    await page.goto("/");
    await expect(page.getByText("Words and pictures are stand-ins until launch.")).toBeVisible();
  });
});
