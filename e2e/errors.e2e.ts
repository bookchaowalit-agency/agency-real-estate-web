import { expect, test, type Page } from "@playwright/test";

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

const FRAME_ANCESTORS =
  "frame-ancestors 'self' https://bookchaowalit.com https://*.bookchaowalit.com";

// Every service page, found the way a visitor finds it.
async function servicePaths(page: Page) {
  await page.goto("/services/");
  const hrefs = await page
    .locator('main a[href^="/services/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href") ?? ""))]);
  expect(hrefs.length).toBeGreaterThan(0);
  return hrefs;
}

test("every page, the 404 page too, sends the nosniff, referrer and frame headers", async ({ page, request }) => {
  for (const path of ["/", ...(await servicePaths(page)), "/services/", "/no-such-page/"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    // The whole value: an extra or missing origin fails.
    expect(headers["content-security-policy"], path).toBe(FRAME_ANCESTORS);
  }
});

// The rules of the robots.txt group that names `User-agent: *`. Groups are separated by a blank line.
function wildcardRules(robots: string) {
  const groups = robots.split(/\n\s*\n/).map((group) => group.split("\n").map((line) => line.trim()));
  return groups.filter((lines) => lines.includes("User-Agent: *") || lines.includes("User-agent: *")).flat();
}

test("search engines are kept out: robots disallows all, the sitemap lists no pages, every page is noindex", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(wildcardRules(robots)).toContain("Disallow: /");
  expect(robots).not.toMatch(/^Sitemap:/m);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).not.toContain("<url>");
  for (const path of ["/", ...(await servicePaths(page)), "/services/"]) {
    expect((await page.goto(path))?.status(), path).toBe(200);
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute("content", /noindex/);
  }
});
