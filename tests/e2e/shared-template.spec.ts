import { test, expect } from "@playwright/test";

test("website pages use one header, footer, CTA and font scale", async ({ page }, info) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: info.project.name === "desktop" ? 1440 : 390, height: 900 });
  const snapshots = [];
  for (const [path, label] of [
    ["/", "صفحه اصلی"],
    ["/services", "خدمات"],
    ["/contact", "تماس با ما"],
  ] as const) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator("footer")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    if (info.project.name === "mobile") {
      await page.getByRole("button", { name: "باز کردن منو" }).click();
      await expect(
        page
          .getByRole("dialog", { name: "منوی اصلی" })
          .getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await page.keyboard.press("Escape");
    } else
      await expect(
        page
          .getByRole("navigation", { name: "منوی اصلی", exact: true })
          .getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    const snapshot = await page.evaluate(() => {
      function style(selector: string) {
        const s = getComputedStyle(document.querySelector(selector)!);
        return { font: s.fontFamily, size: s.fontSize, line: s.lineHeight, color: s.color };
      }
      const footer = document.querySelector("footer")!.getBoundingClientRect();
      const cta = document.querySelector("main>section:last-child")!.getBoundingClientRect();
      return {
        h1: style("h1"),
        header: style("header"),
        footer: style("footer"),
        footerHeight: footer.height,
        cta: style("main>section:last-child"),
        ctaHeight: cta.height,
      };
    });
    snapshots.push(snapshot);
  }
  expect(snapshots[1]).toEqual(snapshots[0]);
  expect(snapshots[2]).toEqual(snapshots[0]);
});

test("theme and navigation survive transitions between website pages", async ({ page }, info) => {
  await page.goto("/");
  await page.locator(".theme-toggle:visible").click();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "باز کردن منو" }).click();
  const nav = page.getByRole("navigation", {
    name: info.project.name === "mobile" ? "منوی موبایل" : "منوی اصلی",
    exact: true,
  });
  await nav.getByRole("link", { name: "خدمات", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("#service-selection")).toHaveCSS("background-color", "rgb(25, 28, 32)");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "باز کردن منو" }).click();
  await nav.getByRole("link", { name: "تماس با ما", exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("با هویدا در تماس باشید");
  await page.reload();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
});
