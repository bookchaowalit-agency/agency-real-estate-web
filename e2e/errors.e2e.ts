import { expect, test } from "@playwright/test";

// Plain Playwright on purpose: a 404 is the expected answer here, so the shared fixture (which fails on any 4xx) is not used.

test("an unknown address gets the 404 page with a link back home", async ({ page }) => {
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.locator('main a[href="/"], header a[href="/"]').first().click();
  await expect(page).toHaveURL(/^https?:\/\/localhost:\d+\/$/);
});

test("an unknown service address is a 404, not a service page", async ({ request }) => {
  const response = await request.get("/services/not-a-service/");
  expect(response.status()).toBe(404);
});

test("every page sends the nosniff, referrer and frame headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'self'");
});

test("search engines are kept out: robots disallows all, the sitemap lists no pages, every page is noindex", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
  expect(robots).not.toMatch(/^Sitemap:/m);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("<url>");
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
