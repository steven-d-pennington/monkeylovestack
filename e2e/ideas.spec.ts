import { expect, test } from "@playwright/test";

test.describe("ideas section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#ideas");
  });

  test("shows the first idea and switches when another business is picked", async ({
    page,
  }) => {
    const panel = page.getByRole("tabpanel");
    await expect(
      page.getByRole("tab", { name: "Bakery or café" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      panel.getByRole("heading", { name: "The neighborhood bakery" }),
    ).toBeVisible();

    await page.getByRole("tab", { name: "Trades" }).click();
    await expect(page.getByRole("tab", { name: "Trades" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      panel.getByRole("heading", { name: "The contractor with a full truck" }),
    ).toBeVisible();
    await expect(
      panel.getByRole("img", { name: /quote request form/ }),
    ).toBeVisible();
  });

  test("moves between ideas with the arrow keys", async ({ page }) => {
    await page.getByRole("tab", { name: "Bakery or café" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(
      page.getByRole("tab", { name: "Salon or studio" }),
    ).toBeFocused();
    await expect(
      page
        .getByRole("tabpanel")
        .getByRole("heading", { name: "The busy studio" }),
    ).toBeVisible();
    await page.keyboard.press("End");
    await expect(
      page.getByRole("tab", { name: "Growing team" }),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("talk to me about this picks the matching kind of project in the form", async ({
    page,
  }) => {
    await page.getByRole("tab", { name: "Maker" }).click();
    await page
      .getByRole("tabpanel")
      .getByRole("link", { name: "Talk to me about this" })
      .click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByLabel("What kind of project?")).toHaveValue(
      "An online store",
    );
  });
});
