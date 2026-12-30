import { test, expect } from "@playwright/test";

test.describe("desktop footer", () => {
  test.use({ hasTouch: false, isMobile: false });
  test("header fits the document, three footer groups align and only the hovered icon turns yellow", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1504, 1366, 1101]) {
      await page.setViewportSize({ width, height: 760 });
      await page.evaluate(() => scrollTo(0, 0));
      await expect(page.locator("header")).toHaveAttribute("data-mode", "hero");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0);
      await page.locator(".foot").scrollIntoViewIfNeeded();
      const layout = await page.locator(".foot").evaluate((el) => {
        const brand = el.firstElementChild!.getBoundingClientRect();
        const menu = el.querySelector(".map")!.getBoundingClientRect();
        const social = el.querySelector(".social")!.getBoundingClientRect();
        const centers = [
          el.querySelector(".script")!,
          el.querySelector(".map a")!,
          el.querySelector(".social")!,
        ].map((item) => {
          const box = item.getBoundingClientRect();
          return box.top + box.height / 2;
        });
        return {
          offset: Math.max(...centers) - Math.min(...centers),
          gapDelta: Math.abs(brand.left - menu.right - (menu.left - social.right)),
          padding: brand.top - el.getBoundingClientRect().top,
        };
      });
      expect(layout.offset).toBeLessThan(2);
      expect(layout.gapDelta).toBeLessThan(2);
      expect(layout.padding).toBeLessThan(50);
    }
    const icons = page.locator(".social > span");
    await expect(icons).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await icons.nth(i).hover();
      for (let j = 0; j < 3; j++)
        await expect(icons.nth(j)).toHaveCSS(
          "background-color",
          i === j ? "rgb(255, 220, 53)" : "rgb(255, 255, 255)",
        );
    }
  });
});
test("login fits on short screens including feedback", async ({ page, isMobile }) => {
  const sizes: [number, number][] = isMobile
    ? [
        [320, 320],
        [320, 568],
        [360, 640],
        [375, 667],
        [390, 844],
        [440, 956],
        [568, 320],
        [844, 390],
        [768, 1024],
      ]
    : [
        [1024, 600],
        [1280, 720],
        [1366, 768],
        [1440, 900],
        [1920, 1080],
        [900, 500],
        [1280, 640],
      ];
  await page.goto("/login");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    for (const value of ["", "123", "09123456789"]) {
      await page.locator("input[type=tel]").fill(value);
      if (value) await page.locator("#login-form button").click();
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return [doc.scrollWidth - doc.clientWidth, doc.scrollHeight - doc.clientHeight];
      });
      expect
        .soft(overflow, width + "x" + height + " with " + value.length + " digits")
        .toEqual([0, 0]);
    }
  }
});

test("compact menu keeps search and sign-in accessible in portrait and landscape", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [440, 956],
    [568, 320],
    [844, 390],
    [1024, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.getByRole("button", { name: "منو" }).click();
    const menu = page.getByRole("dialog");
    await expect(menu.getByRole("link", { name: /ورود/ })).toBeInViewport({ ratio: 0.99 });
    const excess = await menu.evaluate((el) => [
      el.scrollWidth - el.clientWidth,
      el.scrollHeight - el.clientHeight,
    ]);
    expect(excess, width + "x" + height).toEqual([0, 0]);
    await menu.getByRole("button", { name: "جست و جو" }).click();
    await expect(menu.getByRole("searchbox")).toBeFocused();
    await menu.getByRole("button", { name: "بازگشت به منو" }).click();
    await menu.getByRole("button", { name: "بستن", exact: true }).click();
  }
});

test("return button stays clear of the copyright text at the end of the page", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  for (const width of isMobile ? [320, 375, 440] : [761, 820, 1101, 1440]) {
    await page.setViewportSize({ width, height: 720 });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const button = page.locator(".back-to-top");
    await expect(button).toBeVisible();
    const buttonLeft = await button.evaluate((el) => el.getBoundingClientRect().left);
    expect(buttonLeft).toBeGreaterThan(width / 2);
    const textRight = await page.locator("footer small").evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect().right;
    });
    expect(textRight, width + "px").toBeLessThan(buttonLeft);
  }
});

test("theme persists across routes and reloads, login has an explicit home action", async ({
  page,
}) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "حالت تاریک" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(25, 28, 32)");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.goto("/login");
  await page.getByRole("link", { name: "بازگشت به صفحه اصلی" }).click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("service actions and process descriptions stay aligned at every breakpoint", async ({
  page,
  isMobile,
}) => {
  await page.goto("/services#service-8");
  await expect(page.locator(".consult-strip h3")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#service-panel a")).toHaveAttribute("href", /service=8/);
  for (const width of isMobile
    ? [320, 375, 430, 480, 520, 760]
    : [761, 820, 1101, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 820 });
    const result = await page.evaluate(() => {
      const descriptions = [...document.querySelectorAll(".process-steps p")].map(
        (e) => e.getBoundingClientRect().top,
      );
      const misaligned = descriptions.some((y, i) => Math.abs(y - descriptions[i - (i % 2)]!) > 1);
      const wrapped = [
        ...document.querySelectorAll(".consultation-links a, #service-panel a, .selection > a"),
      ]
        .filter((el) => {
          const text = document.createRange();
          text.selectNodeContents(el);
          return (
            text.getBoundingClientRect().height > parseFloat(getComputedStyle(el).lineHeight) + 1
          );
        })
        .map((el) => el.textContent);
      return { misaligned, wrapped };
    });
    expect.soft(result, String(width)).toEqual({ misaligned: false, wrapped: [] });
  }
});
