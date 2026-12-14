import { expect, test } from "@playwright/test";

// Third-party screenshots and fonts are not part of what we verify here.
test.beforeEach(async ({ page }) => {
  await page.route("https://image.thum.io/**", (route) => route.abort());
});

test("renders without app errors and with no horizontal overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && !/Failed to load resource|net::ERR/.test(message.text()) && errors.push(message.text()));
  await page.goto("/");
  await expect(page).toHaveTitle(/Mohsen Jahangiri/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("digital experiences");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("hero portrait is the optimised image, not the original photo", async ({ page }) => {
  await page.goto("/");
  const portrait = page.getByAltText("Portrait of Mohsen Jahangiri");
  await expect(portrait).toBeVisible();
  const source = await portrait.evaluate((img: HTMLImageElement) => img.currentSrc);
  expect(source).toMatch(/portrait-(460|920)\.webp$/);
});

test("project filter and case study dialog work", async ({ page }) => {
  await page.goto("/#work");
  await page.getByRole("button", { name: /^Next\.js/ }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.getByRole("button", { name: /^All/ }).click();
  await page.getByRole("button", { name: /Case study/ }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("The challenge");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("failed project screenshots fall back to a typographic card", async ({ page }) => {
  await page.goto("/");
  // Screenshots are lazy-loaded, so they only start (and fail) once scrolled near the viewport.
  await page.locator(".project-grid").scrollIntoViewIfNeeded();
  await expect(page.getByRole("img", { name: /preview unavailable/ }).first()).toBeVisible();
});

test("every external project link is well-formed and opens safely", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator(".project-links a").evaluateAll((anchors) =>
    anchors.map((a) => ({ href: (a as HTMLAnchorElement).href, rel: a.getAttribute("rel"), target: a.getAttribute("target") })),
  );
  expect(hrefs.length).toBeGreaterThanOrEqual(8);
  for (const link of hrefs) {
    expect(link.href).toMatch(/^https:\/\//);
    expect(link.target).toBe("_blank");
    expect(link.rel).toContain("noreferrer");
  }
});

test("résumé PDF and share image are served", async ({ request }) => {
  const cv = await request.get("/Mohsen-Jahangiri-CV.pdf");
  expect(cv.ok()).toBe(true);
  expect(cv.headers()["content-type"]).toContain("pdf");
  expect((await request.get("/images/og-image.jpg")).ok()).toBe(true);
  expect((await request.get("/sitemap.xml")).ok()).toBe(true);
});

test("mobile navigation opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile && (page.viewportSize()?.width ?? 0) > 700, "mobile menu only below 700px");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
});
