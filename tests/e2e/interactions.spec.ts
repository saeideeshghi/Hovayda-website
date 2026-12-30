import { test, expect } from "@playwright/test";

test("article overlays and FAQ indicators respond to interaction", async ({ page, isMobile }) => {
  await page.goto("/");
  const cards = page.locator(".preview .grid a");
  for (const card of await cards.all()) {
    const overlay = card.locator(".picture span");
    await expect(overlay).toHaveCSS("opacity", "0");
    if (isMobile) continue;
    await card.hover();
    await expect(overlay).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    await expect(overlay).toHaveCSS("opacity", "0");
  }
  const summary = page.locator("summary").first();
  const indicator = () => summary.evaluate((el) => getComputedStyle(el, "::after").transform);
  await expect
    .poll(() => summary.evaluate((el) => getComputedStyle(el, "::after").maskImage))
    .toContain("chevron.svg");
  const initial = await indicator();
  await summary.click();
  await expect.poll(indicator).not.toBe(initial);
});

test("featured projects keep their height and cycle automatically", async ({ page }) => {
  await page.goto("/");
  const region = page.getByRole("region", { name: "پروژه های شاخص" });
  await region.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const height = () => region.evaluate((el) => el.getBoundingClientRect().height);
  const initial = await height();
  const dots = region.locator("button[aria-pressed]");
  await expect(dots.nth(1)).toHaveAttribute("aria-pressed", "true", { timeout: 9500 });
  await region.getByRole("button", { name: "توقف پخش خودکار" }).click();
  for (const dot of await dots.all()) {
    await dot.click();
    await expect(dot).toHaveAttribute("aria-pressed", "true");
    expect(await height()).toBe(initial);
  }
});

test("expertise cards alternate outlines and shadows and highlight the detail link on hover", async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize({ width: isMobile ? 440 : 1440, height: 960 });
  await page.goto("/");
  const software = page.locator('a[href="/services#service-0"]').filter({ hasText: "جزئیات خدمت" });
  const network = page.locator('a[href="/services#service-2"]').filter({ hasText: "جزئیات خدمت" });
  await expect(software).toBeVisible();
  await expect(network).toBeVisible();
  const outline = () => software.evaluate((el) => getComputedStyle(el, "::after").backgroundImage);
  expect(await outline()).toContain("conic-gradient");
  await expect(network).not.toHaveCSS("box-shadow", "none");
  if (isMobile) {
    expect(await outline()).toContain("from 90deg");
    await expect(software.locator("p")).toHaveCSS("text-align", "justify");
  } else {
    await software.hover();
    await expect(software.locator("span")).toHaveCSS("color", "rgb(255, 220, 53)");
    await page.mouse.move(0, 0);
    await expect(software.locator("span")).toHaveCSS("color", "rgb(21, 105, 96)");
  }
});

test("services and about use ordered steps with the design's numbered symbols", async ({
  page,
}) => {
  for (const route of ["/services", "/about"]) {
    await page.goto(route);
    const steps = page.locator(".process").getByRole("listitem");
    await expect(steps).toHaveCount(4);
    for (const [i, step] of (await steps.all()).entries()) {
      const symbol = step.locator("img");
      await expect(symbol).toHaveAttribute("src", "/assets/step-" + (i + 1) + ".svg");
      await symbol.scrollIntoViewIfNeeded();
      await expect
        .poll(() => symbol.evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});
