import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
test("hero reflows, uses local fonts and matches reference dimensions", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    test.setTimeout(90000);
    await mkdir("docs/verification/screenshots", { recursive: true });
    for (const width of [320, 360, 440, 768, 1024, 1200, 1440, 1920]) {
        await page.setViewportSize({ width, height: 1100 });
        await page.goto("/");
        await page.evaluate(() => document.fonts.ready);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        const layout = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth, hero: document.querySelector("section")?.getBoundingClientRect().height, fonts: [...document.fonts].map(f => ({ family: f.family, status: f.status })) }));
        expect(layout.scroll).toBeLessThanOrEqual(layout.width);
        expect(layout.fonts.filter(f => f.status === "loaded").length).toBeGreaterThanOrEqual(2);
        if (width === 440)
            expect(layout.hero).toBe(956);
        if (width === 1440)
            expect(layout.hero).toBe(1031);
        await page.locator('section[aria-labelledby="hero-title"]').screenshot({ path: `docs/verification/screenshots/hero-${width}.png` });
        await page.locator('section[aria-labelledby="expertise-title"]').screenshot({path:`docs/verification/screenshots/services-${width}.png`});
    }
});
test("mobile navigation traps focus, dismisses and restores trigger", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile");
    await page.setViewportSize({width:440,height:956});
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "باز کردن منو" });
    await trigger.click();
    const menu = page.getByRole("dialog", { name: "منوی موبایل" });
    await expect(menu).toBeVisible();
    for (let i=0;i<10;i++) { await page.keyboard.press("Tab"); expect(await menu.evaluate(el=>el.contains(document.activeElement))).toBe(true); }
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await page.getByRole("button", { name: "بستن منو" }).click();
    await expect(menu).not.toBeVisible();
    await trigger.click();
    await page.screenshot({ path: "docs/verification/screenshots/menu-mobile.png", scale: "css" });
    await page.mouse.click(10, 300);
    await expect(menu).not.toBeVisible();
});

