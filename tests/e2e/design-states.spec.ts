import { test, expect, type Locator } from "@playwright/test";

const orange = "rgb(252, 163, 17)";
const gold = "rgb(255, 220, 53)";
const teal = "rgb(21, 105, 96)";

async function hoverColor(target: Locator, property: string, color: string) {
  const before = await target.evaluate(
    (el, key) => getComputedStyle(el).getPropertyValue(key),
    property,
  );
  await target.hover();
  await expect(target).toHaveCSS(property, color);
  await target.page().mouse.move(0, 0);
  await expect(target).toHaveCSS(property, before);
}

test.describe("pointer interactions", () => {
  test.use({ hasTouch: false, isMobile: false });
  test.beforeEach(async ({ page }, info) => {
    const compact = info.project.name === "mobile";
    await page.setViewportSize({ width: compact ? 1101 : 1440, height: 960 });
    await page.emulateMedia({ reducedMotion: compact ? "no-preference" : "reduce" });
  });
  test("header, callout and footer keep brand colors", async ({ page }) => {
    await page.goto("/");
    const logo = page.locator("header > a[href='/'] img");
    await logo.hover();
    await expect(logo).toHaveCSS("filter", "none");
    await hoverColor(page.locator("header .button"), "background-color", orange);
    for (const [selector, base, active] of [
      [".hero .glass", "rgb(255, 255, 255)", gold],
      ["footer .call", gold, orange],
    ] as const) {
      const strip = page.locator(selector);
      const action = strip.getByRole("link");
      const icon = action.locator(".call-icon");
      await strip.hover({ position: { x: 12, y: 32 } });
      await expect(action).toHaveCSS("color", base);
      await icon.hover();
      await expect(action).toHaveCSS("color", active);
      await expect(icon).toHaveCSS("background-color", gold);
      await expect(icon).toHaveCSS("transform", "none");
      await strip.hover({ position: { x: 12, y: 32 } });
      await expect(action).toHaveCSS("color", base);
      await hoverColor(action, "color", active);
    }
    await hoverColor(page.locator(".why > a"), "background-color", orange);
    await expect(page.locator(".foot p")).toHaveCSS("text-align", "justify");
    const logoRight = await page.locator(".foot .script img").evaluate((el) => {
      const rect = el.getBoundingClientRect();
      // The visible mark starts roughly a quarter of the way into the padded logo asset.
      return rect.right - rect.width * 0.24;
    });
    const textRight = await page
      .locator(".foot p")
      .evaluate((el) => el.getBoundingClientRect().right);
    expect(Math.abs(textRight - logoRight)).toBeLessThan(4);
    await hoverColor(page.locator(".preview .row a"), "color", teal);
  });
  test("featured project actions and gallery use the design colors", async ({ page }) => {
    await page.goto("/");
    const download = page.getByRole("link", { name: /دانلود از کافه/ });
    await expect(download).toBeVisible();
    await hoverColor(download, "background-color", orange);
    await hoverColor(page.locator('a[href="/portfolio/dorehami"]'), "color", gold);
    await page.goto("/portfolio");
    const link = page.locator(".gallery a").first();
    const overlay = link.locator(".picture span");
    const bodyColor = await link.locator("p").evaluate((el) => getComputedStyle(el).color);
    await expect(overlay).toHaveCSS("opacity", "0");
    await link.hover();
    await expect(overlay).toHaveCSS("opacity", "1");
    await expect(overlay).toHaveCSS("color", gold);
    await expect(overlay).toHaveText(await link.locator("h3").innerText());
    await expect(link).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(link.locator("p")).toHaveCSS("color", bodyColor);
    await link.click();
    await expect(page.locator(".project .button")).toHaveText(/دانلود از کافه/);
    const photo = page.locator(".project .grid:not(.two) img").first();
    await photo.hover();
    await expect(photo).toHaveCSS("transform", "none");
    await expect(photo).toHaveCSS("filter", "none");
  });
  test("reading links gain weight without changing color, article underlines grow and return", async ({
    page,
  }) => {
    await page.goto("/articles/automation");
    const link = page.locator(".reading aside a").first();
    await link.scrollIntoViewIfNeeded();
    const before = await link.boundingBox();
    await link.hover();
    await expect(link).toHaveCSS("font-weight", "700");
    await expect(link).toHaveCSS("color", teal);
    expect(await link.boundingBox()).toEqual(before);
    await hoverColor(page.locator(".reading .button"), "background-color", orange);
    await page.goto("/");
    const title = page.locator(".preview h3").first();
    const line = () => title.evaluate((el) => parseFloat(getComputedStyle(el, "::after").width));
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.fonts.ready);
    const width = await line();
    await title.hover();
    await expect.poll(line).toBeGreaterThan(width);
    await page.mouse.move(0, 0);
    await expect.poll(line).toBe(width);
  });
  test("service consultation becomes lighter and stays legible", async ({ page }) => {
    await page.goto("/services");
    await hoverColor(page.locator(".service a"), "background-color", "rgb(31, 127, 117)");
  });
});

test("login is reachable, validates locally and never sends the phone", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "منو" }).click();
  const entry = page.getByRole("link", { name: /ورود/ });
  await expect(entry).toBeVisible();
  await entry.click();
  await expect(page).toHaveURL(/\/login$/);
  const input = page.getByRole("textbox", { name: "شماره موبایل" });
  const submit = page.getByRole("button", { name: "ورود/ثبت نام" });
  const sent: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" || r.url().includes("09123456789")) sent.push(r.url());
  });
  if (!isMobile) await hoverColor(submit, "background-color", "rgb(248, 216, 56)");
  await input.fill("۱۲۳");
  await submit.click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await input.fill("۰۹۱۲۳۴۵۶۷۸۹");
  await page.getByRole("checkbox").check();
  await submit.click();
  await expect(page.getByRole("status")).toContainText("فعال نیست");
  expect(sent).toEqual([]);
  await page.getByRole("link", { name: "هویدا" }).click();
  await expect(page).toHaveURL(/\/$/);
});
test("keyboard users see the card action and the overlay clears on blur", async ({ page }) => {
  await page.goto("/portfolio");
  await page.keyboard.press("Tab");
  const card = page.locator(".gallery a").first();
  await card.focus();
  await expect(card).toBeFocused();
  const overlay = card.locator(".picture span");
  await expect(overlay).toHaveCSS("opacity", "1");
  await page.keyboard.press("Tab");
  await expect(overlay).toHaveCSS("opacity", "0");
});
