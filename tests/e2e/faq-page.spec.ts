import { test, expect } from "@playwright/test";

test("FAQ reference layout reflows and uses the website shell", async ({ page }, info) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/faq");
  await expect(page).toHaveTitle("سوالات متداول | هویدا");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "سوالات متداول پیش از شروع همکاری",
  );
  for (const width of info.project.name === "desktop" ? [320, 390, 768, 1024, 1440, 1920] : [390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBe(true);
    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator("footer")).toHaveCount(1);
    await expect(page.locator("[data-faq-category]")).toHaveCount(8);
    await expect(page.locator("#category-content")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#category-brand-growth")).toHaveAttribute("aria-expanded", "false");
    expect((await page.locator("#hero-section").boundingBox())!.height).toBe(900);
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: `docs/verification/faq-page/layout-${width}.png`,
        fullPage: true,
      });
  }
  await expect(page.locator('img[src^="http"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("FAQ categories and answers work with keyboard, smooth disclosure and more questions", async ({
  page,
}) => {
  await page.goto("/faq");
  const cooperation = page.locator('section[aria-labelledby="cooperation-faq-heading"]');
  await expect(cooperation.locator("[data-faq-trigger]")).toHaveCount(3);
  await cooperation.getByRole("button", { name: "بیشتر بخوانید", exact: true }).click();
  await expect(cooperation.locator("[data-faq-trigger]")).toHaveCount(6);
  await cooperation.getByRole("button", { name: "کمتر بخوانید", exact: true }).click();
  await expect(cooperation.locator("[data-faq-trigger]")).toHaveCount(3);
  const brand = page.locator("#category-brand-growth");
  await brand.focus();
  await brand.press("Enter");
  await expect(brand).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#category-panel-content")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator("#category-panel-content")).toHaveAttribute("inert", "");
  const panel = page.getByRole("region", { name: "مسیر مطمئن رشد برند", exact: true });
  await expect(panel).toHaveCSS("visibility", "visible");
  const first = panel.locator("[data-faq-trigger]").first();
  await first.focus();
  await first.press("Space");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await first.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await brand.focus();
  await brand.press("Space");
  await expect(page.locator("#category-panel-brand-growth")).toHaveCSS("visibility", "hidden");
});

test("FAQ search normalizes Persian letters, filters answers and clears empty results", async ({
  page,
}) => {
  await page.goto("/faq");
  const search = page.getByRole("searchbox", { name: "سوالت رو جستجو کن" });
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") requests.push(request.url());
  });
  await search.fill("كلمات كليدي");
  await expect(page.getByRole("status")).toContainText("۱ سوال مرتبط");
  await expect(page.locator("[data-faq-category]")).toHaveCount(1);
  await expect(page.locator("#category-seo")).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("button", { name: "کلمات کلیدی چگونه انتخاب می‌شوند؟", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "جستجوی سوالات", exact: true }).click();
  await search.fill("zzzz-unmatched-879");
  await expect(page.getByRole("status")).toContainText("سوالی با این عبارت پیدا نشد");
  await expect(page.locator("[data-faq-category]")).toHaveCount(0);
  await page.getByRole("button", { name: "پاک کردن جستجو" }).click();
  await expect(search).toHaveValue("");
  await expect(page.locator("[data-faq-category]")).toHaveCount(8);
  expect(requests).toEqual([]);
});

test("FAQ dark mode and links from completed pages work", async ({ page }, info) => {
  await page.goto("/");
  await page.locator("#faq").getByRole("link", { name: "بیشتر بخوانید" }).click();
  await expect(page).toHaveURL(/\/faq$/);
  await page.locator(".theme-toggle:visible").click();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("#cooperation-faq-question-start")).toHaveCSS(
    "color",
    "rgb(94, 234, 212)",
  );
  await expect(page.locator("#faq-search")).toHaveCSS("color", "rgb(241, 245, 249)");
  const closed = page.locator("#category-seo");
  await expect(closed).toHaveCSS("color", "rgb(241, 245, 249)");
  await page.locator("#category-content").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: `docs/verification/faq-page/dark-${info.project.name}.png`,
    fullPage: true,
  });
  await page.goto("/services");
  await page.locator("#faq").getByRole("link", { name: "بیشتر بخوانید" }).click();
  await expect(page).toHaveURL(/\/faq$/);
});
