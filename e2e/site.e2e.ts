import type { Locator, Page } from "@playwright/test";
import { expect, open, ready, test } from "./fixtures";

// Keyboard only: presses Tab until the element has focus, never focuses it from code.
async function tabTo(page: Page, target: Locator, limit = 80) {
  for (let press = 0; press < limit; press++) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab did not reach the element in ${limit} presses`);
}

test("the home page has one main heading and no form or field that collects data", async ({
  page,
}) => {
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("form, input, textarea, select")).toHaveCount(0);
});

test("every link on the home page leads to an existing section or an existing page", async ({
  page,
  request,
}) => {
  await open(page);
  const hrefs = await page
    .locator("header a[href], main a[href], footer a[href]")
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href") ?? ""))]);
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    if (href.startsWith("#") && href.length > 1) {
      await expect(page.locator(`[id="${href.slice(1)}"]`), href).toHaveCount(1);
    } else if (href.startsWith("/")) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  }
});

test("a service page opens from the services list, carries its structured data and goes back home", async ({
  page,
}) => {
  await open(page, "/services/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("main").getByRole("link").first().click();
  await expect(page).toHaveURL(/\/services\/[^/]+\/?$/);
  await ready(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(scripts.length).toBeGreaterThan(0);
  for (const script of scripts) expect(() => JSON.parse(script)).not.toThrow();
  await page.locator('main a[href="/"]').first().click();
  await expect(page).toHaveURL(/^https?:\/\/localhost:\d+\/$/);
});

test("keyboard only: Tab reaches the first link in the main content and Enter follows it", async ({
  page,
}) => {
  await open(page);
  const link = page.getByRole("main").getByRole("link").first();
  await tabTo(page, link);
  const before = page.url();
  await page.keyboard.press("Enter");
  await expect(page).not.toHaveURL(before);
});
