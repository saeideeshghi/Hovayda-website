import { test, expect } from "@playwright/test";

test("services route matches references and supports service selection", async ({ page }, info) => {
  const desktop = info.project.name === "desktop";
  await page.setViewportSize({ width: desktop ? 1440 : 440, height: 1100 });
  await page.goto("/services");
  await page.evaluate(() => document.fonts.ready);
  await expect(page).toHaveTitle("خدمات | هویدا");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("چه کارهایی انجام می‌دهیم؟");
  const hero = page.getByRole("region", { name: "چه کارهایی انجام می‌دهیم؟" });
  expect((await hero.boundingBox())!.height).toBe(1100);
  if (desktop)
    await expect(
      page
        .getByRole("navigation", { name: "منوی اصلی" })
        .getByRole("link", { name: "خدمات", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  else {
    await page.getByRole("button", { name: "باز کردن منو" }).click();
    await expect(
      page.getByRole("dialog").getByRole("link", { name: "خدمات", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await page.keyboard.press("Escape");
  }
  await hero.screenshot({
    path: `docs/verification/screenshots/services-page-hero-${info.project.name}.png`,
    scale: "css",
  });
  const section = page.getByRole("region", { name: "حوزه های تخصص ما" });
  await section.scrollIntoViewIfNeeded();
  await expect(
    section.getByRole(desktop ? "tab" : "button", { name: "تولید محتوای اثرگذار", exact: true }),
  ).toHaveAttribute(desktop ? "aria-selected" : "aria-expanded", "true");
  await expect(section.getByRole("link", { name: "درخواست مشاوره ی تولید محتوا" })).toBeVisible();
  await section.screenshot({
    path: `docs/verification/screenshots/services-selection-${info.project.name}.png`,
    scale: "css",
  });
  if (desktop) {
    const content = section.getByRole("tab", { name: "تولید محتوای اثرگذار", exact: true });
    await content.focus();
    await page.keyboard.press("ArrowDown");
    await expect(
      section.getByRole("tab", { name: "تبلیغ با هدف جذب مشتری", exact: true }),
    ).toBeFocused();
    await expect(section.getByRole("tabpanel")).toHaveAccessibleName("تبلیغ با هدف جذب مشتری");
  } else {
    await section.getByRole("button", { name: "مسیر مطمئن رشد برند", exact: true }).click();
    await expect(
      section.getByRole("button", { name: "مسیر مطمئن رشد برند", exact: true }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(
      section.getByRole("region", { name: "مسیر مطمئن رشد برند", exact: true }),
    ).toBeVisible();
  }
  const process = page.getByRole("region", { name: "فرایند همکاری" });
  await expect(process.locator("li")).toHaveCount(4);
  await process.screenshot({
    path: `docs/verification/screenshots/services-process-${info.project.name}.png`,
    scale: "css",
  });
  await page.getByRole("region", { name: "با هویدا در تماس باشید" }).screenshot({
    path: `docs/verification/screenshots/services-contact-${info.project.name}.png`,
    scale: "css",
  });
  const faq = page.getByRole("region", { name: "سوالات متداول" });
  await expect(faq.locator("[data-faq-item]")).toHaveCount(3);
  await faq.screenshot({
    path: `docs/verification/screenshots/services-faq-${info.project.name}.png`,
    scale: "css",
  });
  if (desktop) {
    for (const width of [320, 360, 440, 768, 1024, 1200, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1100 });
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
          ),
        )
        .toBe(true);
    }
  }
  await page.goto("/services#seo");
  await expect(
    section.getByRole(desktop ? "tab" : "button", { name: "حضور در صدر نتایج گوگل", exact: true }),
  ).toHaveAttribute(desktop ? "aria-selected" : "aria-expanded", "true");
});
