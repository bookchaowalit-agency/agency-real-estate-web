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

// Where the home page may lead outside this site. The tests do not call other sites, so a new or mistyped
// address fails here until someone has opened it and put it on the list.
const OUTSIDE = [
  "https://agency.bookchaowalit.com/agencies",
  "https://baanklang.vercel.app/post",
  "https://baanklang.vercel.app/wanted",
  "https://bookchaowalit.com/privacy",
  "https://monitor.bookchaowalit.com/",
  "mailto:bookchaowalit.work@gmail.com",
];

test("every link on the home page leads to an existing page and section, or to a known outside address", async ({
  page,
  request,
}) => {
  await open(page);
  const hrefs = await page
    .locator("body a")
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href") ?? ""))]);
  expect(hrefs.length).toBeGreaterThan(0);
  const home = new URL(page.url());
  const outside: string[] = [];
  for (const href of hrefs) {
    expect(href.trim(), "a link without an address").not.toBe("");
    const target = new URL(href, home);
    if (target.origin !== home.origin) {
      outside.push(href);
      continue;
    }
    const section = decodeURIComponent(target.hash.slice(1));
    target.hash = "";
    const response = await request.get(target.href);
    expect(response.status(), href).toBe(200);
    if (href.includes("#")) {
      const found = await page.evaluate(
        ([html, id]) =>
          [...new DOMParser().parseFromString(html, "text/html").querySelectorAll("[id]")].filter(
            (element) => id !== "" && element.id === id,
          ).length,
        [await response.text(), section],
      );
      expect(found, `${href} must name exactly one section of the page`).toBe(1);
    }
  }
  expect(outside.sort()).toEqual(OUTSIDE);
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
