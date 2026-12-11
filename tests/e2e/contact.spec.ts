import { test, expect } from "@playwright/test";

test("contact page uses local reference artwork and reflows without overflow", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/contact");
  await expect(page).toHaveTitle("تماس با ما | هویدا");
  await expect(page.locator('#hero-section a[href="tel:+985197767101"]')).toBeVisible();
  await expect(page.locator('#hero-section a[href="mailto:hoveida@gmail.com"]')).toBeVisible();
  const widths = info.project.name === "desktop" ? [320, 390, 440, 768, 1024, 1440, 1920] : [390];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBe(true);
    await expect(page.getByRole("textbox", { name: "نام و نام خانوادگی" })).toBeVisible();
    await expect(page.locator("#contact-form")).toBeVisible();
    await expect(page.locator("#contact-faq-title")).toHaveCSS(
      "font-size",
      width >= 1024 ? "30px" : width >= 768 ? "48px" : width >= 640 ? "24px" : "16px",
    );
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: `docs/verification/shared-template/contact-final-${width}.png`,
        fullPage: true,
      });
  }
  await page
    .getByRole("button", { name: "در چه روزهایی می‌توانم تماس بگیرم؟", exact: true })
    .click();
  await expect(page.locator("#contact-faq-answer-hours")).toHaveAttribute("aria-hidden", "false");
  expect(errors).toEqual([]);
});

test("contact form validates, accepts Persian digits and never claims an unsent request succeeded", async ({
  page,
}) => {
  await page.goto("/contact?service=" + encodeURIComponent("تولید محتوا"));
  const form = page.locator("#contact-form");
  await expect(form.getByRole("combobox", { name: "موضوع" })).toHaveValue("تولید محتوا");
  const sent: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") sent.push(request.url());
  });
  await form.getByRole("button", { name: "ارسال", exact: true }).click();
  await expect(form.getByRole("status")).toHaveCount(0);
  await form.getByRole("textbox", { name: "نام و نام خانوادگی" }).fill("کاربر آزمایشی");
  await form.getByRole("textbox", { name: "شماره تماس" }).fill("۰۹۱۲۳۴۵۶۷۸۹");
  await form.getByRole("textbox", { name: "آدرس ایمیل" }).fill("review@example.test");
  await expect(form.getByRole("textbox", { name: "شماره تماس" })).toHaveValue("09123456789");
  await form
    .getByRole("textbox", { name: "متن یا سوال مد نظر" })
    .fill("درخواست آزمایشی برای بررسی فرم.");
  await form.getByRole("checkbox", { name: "من ربات نیستم" }).check();
  await form.getByRole("button", { name: "ارسال", exact: true }).click();
  await expect(form.getByRole("status")).toContainText("اطلاعاتی ارسال نشده است");
  expect(sent).toEqual([]);
});

test("service consultation opens the contact form with the matching subject", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: info.project.name === "desktop" ? 1440 : 390, height: 900 });
  await page.goto("/services#content");
  if (info.project.name === "desktop")
    await expect(page.locator("#service-content")).toHaveAttribute("aria-selected", "true");
  await page.getByRole("link", { name: "درخواست مشاوره ی تولید محتوا" }).click();
  await expect(page).toHaveURL(/\/contact\?service=content#contact-form$/, { timeout: 15000 });
  await expect(page.locator('#contact-form select[name="subject"]')).toHaveValue("تولید محتوا");
});
