import { test, expect } from "@playwright/test";
test("site navigation, layout and FAQ search", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("راه‌اندازی شبکه");
  if (isMobile) await page.getByRole("button", { name: "منو" }).click();
  await page.getByRole("navigation", { name: "منوی اصلی" }).getByText("پرسش‌های متداول").click();
  await page.getByRole("searchbox").fill("مالکیت");
  await expect(page.locator("summary").first()).toContainText("مالکیت");
  await page.locator("summary").first().click();
  await expect(page.locator("details[open] p").first()).toBeVisible();
});
test("all public pages render within viewport", async ({ page }) => {
  await page.goto("/");
  test.setTimeout(120000);
  const routes = new Set([
    "/",
    "/about",
    "/services",
    "/faq",
    "/contact",
    "/articles",
    "/portfolio",
  ]);
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (img) => {
          const copy = new Image();
          copy.src = img.src;
          return copy.decode();
        }),
      );
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      route,
    ).toBeTruthy();
    for (const link of await page
      .locator('main a[href^="/"]')
      .evaluateAll((els) => els.map((el) => new URL((el as HTMLAnchorElement).href).pathname)))
      routes.add(link);
  }
  expect(routes.size).toBe(22);
});
test("service deep links, filters and contact validation", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/services#service-0");
  await expect(page.locator(".service h3")).toContainText("پنل داخلی");
  await page.locator(".selection a").getByText("اپلیکیشن اندروید").click();
  await expect(page.locator(".service h3")).toContainText("اپلیکیشن اندروید");
  await page.goto("/portfolio");
  await page.getByRole("button", { name: "اتصال و اتوماسیون" }).click();
  await expect(page.locator(".gallery a")).toHaveCount(1);
  await page.locator(".gallery a").click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("پیام‌پر");
  await page.goto("/contact");
  await page.getByLabel("نام و نام خانوادگی").fill("آزمایش");
  await page.getByLabel("متن پیام").fill("آزمایش");
  await page.getByRole("button", { name: "ساخت پیش‌نویس ایمیل" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "شماره تماس" })).toBeVisible();
  expect(errors).toEqual([]);
});
test("home reference geometry and article navigation", async ({ page, isMobile }) => {
  const width = isMobile ? 440 : 1440;
  await page.setViewportSize({ width, height: 960 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const top = await page
    .locator("footer")
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  expect(Math.abs(top - (isMobile ? 3559 : 4026))).toBeLessThan(60);
  if (!isMobile) {
    await page.getByRole("button", { name: "مقاله بعدی" }).click();
    await expect(page.locator(".preview h3").first()).toContainText("طراحی سایت");
  }
  await page.goto("/services");
  const height = await page.locator(".hero").evaluate((el) => el.getBoundingClientRect().height);
  expect(Math.round(height)).toBe(isMobile ? 956 : 912);
});
test("consultation keeps the selected service and supports editing", async ({ page }) => {
  await page.goto("/services#service-5");
  await page.getByRole("link", { name: "درخواست مشاوره برای اپلیکیشن اندروید" }).click();
  const subject = page.getByRole("combobox", { name: "موضوع" });
  await expect(subject).toHaveValue("اپلیکیشن اندروید");
  await subject.selectOption({ label: "ربات سفارشی" });
  await expect(subject).toHaveValue("ربات سفارشی");
});
test("case study sequence and related reading follow the design", async ({ page }) => {
  await page.goto("/portfolio/bakara");
  await expect(page.locator(".project h3")).toHaveText([
    "رزرو میز",
    "ثبت سفارش",
    "تقسیم صورت‌حساب",
  ]);
  await page.goto("/articles/software");
  await expect(page.locator(".related .grid a")).toHaveCount(2);
  await expect(page.locator(".related .grid a").first()).toHaveAttribute("href", "/articles/panel");
  await expect(page.locator(".related .grid a").last()).toHaveAttribute("href", "/articles/erp");
});
test("menu search handles Persian variants and opens the matching answer", async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 956 });
  await page.goto("/");
  await page.getByRole("button", { name: "منو" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "جست و جو" }).click();
  const input = dialog.getByRole("searchbox");
  await expect(input).toBeFocused();
  await input.fill("كاربري ناموجود 987654");
  await expect(dialog.getByRole("status")).toContainText("پیدا نشد");
  await input.fill("باكارا");
  await expect(dialog.locator('a[href="/portfolio/bakara"]')).toBeVisible();
  await input.fill("پنل داخلي");
  await expect(dialog.locator('a[href="/articles/panel"]')).toBeVisible();
  await expect(dialog.locator('a[href="/services#service-0"]')).toBeVisible();
  await input.fill("مالكيـت كد");
  await dialog.getByRole("link", { name: /مالکیت کد/ }).click();
  await expect(dialog).not.toBeVisible();
  await expect(
    page.locator("details[open] > summary").filter({ hasText: "مالکیت کد" }),
  ).toBeInViewport();
});
test("service selection resets on browser back", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("link", { name: "اپلیکیشن اندروید", exact: true }).click();
  await expect(page.locator(".service h3")).toContainText("اندروید");
  await page.goBack();
  await expect(page.locator(".service h3")).toContainText("اتوماسیون");
});
test("mobile search navigates within the current page", async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 956 });
  for (const [route, query, href] of [
    ["faq", "مالکیت", "/faq#answer-0-2"],
    ["services", "اندروید", "/services#service-5"],
  ] as const) {
    await page.goto("/" + route);
    await page.getByRole("button", { name: "منو" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "جست و جو" }).click();
    await dialog.getByRole("searchbox").fill(query);
    await dialog
      .locator('a[href$="' + href.slice(href.indexOf("#")) + '"]')
      .first()
      .click();
    if (route === "faq") await expect(page.locator("#answer-0-2[open]")).toBeInViewport();
    else await expect(page.locator(".service h3")).toContainText("اندروید");
  }
});
