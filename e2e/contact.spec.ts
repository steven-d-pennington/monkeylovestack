import { expect, test } from "@playwright/test";
import { MOCK_SMTP_PORT } from "../playwright.config";
import { MIN_FILL_MS } from "../src/lib/contact";

// Sending is tested only against the local build, where the form talks to e2e/mock-smtp.mjs.
// Against a deployed address it would send real email, so those tests skip.
const local = !process.env.E2E_BASE_URL;

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#contact");
  });

  test("replaces the old Calendly link", async ({ page }) => {
    await expect(page.locator('a[href*="calendly"]')).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Send" })).toBeVisible();
  });

  test("says which fields are missing", async ({ page }) => {
    test.skip(!local, "posts to the server");
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByText("Please tell me your name.")).toBeVisible();
    await expect(
      page.getByText(
        "Please give me an email or a phone number so I can reach you.",
      ),
    ).toBeVisible();
    await expect(
      page.getByText("Please pick the kind of project."),
    ).toBeVisible();
    await expect(page.getByLabel("Your name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("sends the message and confirms only after the email service accepts it", async ({
    page,
    request,
  }) => {
    test.skip(!local, "would send real email");
    const name = `Pat ${test.info().project.name}`;
    await page.getByLabel("Your name").fill(name);
    await page.getByLabel("Email").fill("pat@example.com");
    await page
      .getByLabel("What kind of project?")
      .selectOption("An online store");
    await page
      .getByLabel(/Tell me a little about it/)
      .fill("A shop for my candles");
    await page.waitForTimeout(MIN_FILL_MS + 200);
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByText(/Your message is on its way/)).toBeVisible();

    const last = await (
      await request.get(`http://127.0.0.1:${MOCK_SMTP_PORT + 1}/last`)
    ).json();
    expect(last.to).toEqual(["steven@example.com"]);
    expect(last.from).toBe("site@example.com");
    expect(last.auth).toEqual({
      user: "site@example.com",
      pass: "test-app-password",
    });
    expect(last.replyTo).toBe("<pat@example.com>");
    expect(last.subject).toContain("An online store");
    expect(last.subject).toContain(name);
    expect(last.text).toContain("A shop for my candles");
  });

  test("keeps what was typed and says so when sending fails", async ({
    page,
  }) => {
    test.skip(!local, "posts to the server");
    await page.getByLabel("Your name").fill("Pat Example");
    await page.locator("#contact-phone").fill("555 010 2030");
    await page.getByLabel("What kind of project?").selectOption("A website");
    await page.getByLabel(/Tell me a little about it/).fill("please-fail");
    await page.waitForTimeout(MIN_FILL_MS + 200);
    await page.getByRole("button", { name: "Send" }).click();
    await expect(
      page.getByText("Sorry, that didn't send. Please try again in a minute."),
    ).toBeVisible();
    await expect(page.getByLabel("Your name")).toHaveValue("Pat Example");
    await expect(page.getByText(/Your message is on its way/)).toHaveCount(0);
  });
});
