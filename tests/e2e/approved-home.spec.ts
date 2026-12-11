import { test, expect } from "@playwright/test";

test("approved homepage reflows with the original typography and local artwork", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (const width of [320, 390, 640, 675, 768, 1020, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBe(true);
    const hero = page.locator("#hero-section");
    expect((await hero.boundingBox())!.height).toBe(900);
    await expect(hero.locator("h1")).toHaveCSS(
      "font-size",
      width >= 1024 ? "54px" : width >= 640 ? "36px" : "28px",
    );
    await expect(page.locator("#expertise h2")).toHaveCSS(
      "font-size",
      width >= 768 ? "30px" : "24px",
    );
    await expect(page.locator("#articles article")).toHaveCount(6);
    const rail = await page.locator("#expertise>div").boundingBox();
    for (const selector of ["#articles>div", "#faq>div", "footer>div"]) {
      const bounds = await page.locator(selector).boundingBox();
      expect(bounds!.x).toBeCloseTo(rail!.x, 1);
      expect(bounds!.width).toBeCloseTo(rail!.width, 1);
    }
  }
  await expect(page.locator('img[src^="http"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("header overlays dismiss, contain focus and restore the trigger", async ({ page }, info) => {
  await page.goto("/");
  if (info.project.name === "mobile") {
    const trigger = page.getByRole("button", { name: "باز کردن منو" });
    await trigger.click();
    const menu = page.getByRole("dialog", { name: "منوی اصلی" });
    await expect(menu).toBeVisible();
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
  }
  const search = page.locator(
    info.project.name === "mobile" ? "#mobile-search-open" : "#desktop-search-open",
  );
  await search.click();
  const searchDialog = page.getByRole("dialog", { name: "جستجو در هویدا" });
  await expect(searchDialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(searchDialog).toBeHidden();
  await expect(search).toBeFocused();
  await page.locator("[data-auth-open]:visible").click();
  const auth = page.getByRole("dialog", { name: "حساب کاربری هویدا" });
  await expect(auth).toBeVisible();
  await auth.getByRole("button", { name: "ثبت‌نام", exact: true }).click();
  await expect(page.locator("#auth-form-register")).toBeVisible();
  await expect(page.locator("#auth-form-login")).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(auth).toBeHidden();
});

test("FAQ opens smoothly and only one answer remains expanded", async ({ page }) => {
  await page.goto("/");
  const buttons = page.locator("[data-faq-trigger]");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
  await buttons.nth(1).click();
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(buttons.nth(1)).toHaveAttribute("aria-expanded", "true");
  await expect
    .poll(() =>
      page
        .locator("#home-faq-title-answer-service")
        .evaluate((el) => el.getBoundingClientRect().height),
    )
    .toBeGreaterThan(20);
  await buttons.nth(1).click();
  await expect
    .poll(() =>
      page
        .locator("#home-faq-title-answer-service")
        .evaluate((el) => el.getBoundingClientRect().height),
    )
    .toBe(0);
});

test("article navigation loops and autoplay respects reduced motion", async ({ page }, info) => {
  await page.goto("/");
  const slider = page.locator("#articles-swiper");
  await slider.scrollIntoViewIfNeeded();
  const index = () =>
    slider.evaluate(
      (el) => (el as HTMLElement & { swiper?: { realIndex: number } }).swiper?.realIndex ?? null,
    );
  await expect.poll(index).not.toBeNull();
  const original = await index();
  if (info.project.name === "desktop") {
    await page.getByRole("button", { name: "مقالات بعدی" }).click();
    await expect.poll(index).not.toBe(original);
    for (let i = 0; i < 5; i++) {
      await page.waitForTimeout(550);
      await page.getByRole("button", { name: "مقالات بعدی" }).click();
    }
    await expect.poll(index).toBe(original);
  } else await expect(page.getByRole("button", { name: "مقالات بعدی" })).toBeHidden();
  await page.mouse.move(0, 0);
  const before = await index();
  await expect.poll(index, { timeout: 8000 }).not.toBe(before);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() =>
      slider.evaluate(
        (el) =>
          (el as HTMLElement & { swiper: { autoplay: { running: boolean } } }).swiper.autoplay
            .running,
      ),
    )
    .toBe(false);
});

test("footer keeps social destinations empty and applies the approved hover", async ({
  page,
}, info) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.locator('a[href="#"],a[target="_blank"]')).toHaveCount(0);
  const social = footer.locator('[aria-label="Instagram"]');
  await expect(social).not.toHaveAttribute("href");
  expect((await social.locator("img").first().boundingBox())!.width).toBe(24);
  if (info.project.name === "desktop") {
    await social.hover();
    await expect(social.locator("img").last()).toHaveCSS("opacity", "1");
    await expect(social).toHaveCSS("border-color", "rgb(252, 163, 17)");
  }
  expect(
    await footer.evaluate(
      (el) =>
        el.getBoundingClientRect().bottom -
        el.lastElementChild!.lastElementChild!.getBoundingClientRect().bottom,
    ),
  ).toBe(24);
});

test("website theme persists across reload", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator(".theme-toggle:visible");
  await toggle.click();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  await page.reload();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  await toggle.click();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "light");
});
