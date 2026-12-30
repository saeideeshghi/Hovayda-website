import { test, expect } from "@playwright/test";

test("navigation becomes compact, keeps destinations visible and returns to top", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/faq");
  const header = page.locator("header");
  const up = page.getByRole("button", { name: "بازگشت به بالا" });
  await expect(header).toHaveCSS("position", "absolute");
  await page.evaluate(() => window.scrollTo(0, 60));
  await expect.poll(async () => (await header.boundingBox())!.y).toBeLessThan(-30);
  await page.evaluate(() => window.scrollTo(0, 340));
  await expect
    .poll(() => header.evaluate((el) => el.getBoundingClientRect().bottom))
    .toBeLessThanOrEqual(0);
  await expect(up).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(up).toBeVisible();
  await expect(header).toHaveCSS("position", "fixed");
  await expect(header).toHaveCSS("top", "0px");
  expect((await header.boundingBox())?.height).toBeLessThanOrEqual(82);
  if (isMobile) {
    await page.getByRole("button", { name: "منو" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "بستن", exact: true }).click();
  }
  await up.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(up).toBeHidden();
  await page.goto("/contact#consult");
  await expect(page.locator("#consult")).toBeInViewport();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.querySelector("#consult")!.getBoundingClientRect().top -
          document.querySelector("header")!.getBoundingClientRect().bottom,
      ),
    )
    .toBeGreaterThanOrEqual(0);
});

test("FAQ category and answer arrows share an axis and lines fade at the edges", async ({
  page,
}) => {
  await page.goto("/faq");
  const group = page.locator(".group[open]").first();
  const metrics = await group.locator("summary").evaluateAll((els) =>
    els.map((el) => {
      const arrow = getComputedStyle(el, "::after");
      return (
        el.getBoundingClientRect().left +
        parseFloat(getComputedStyle(el).paddingLeft) +
        parseFloat(arrow.width) / 2
      );
    }),
  );
  expect(metrics.length).toBeGreaterThan(2);
  expect(Math.max(...metrics) - Math.min(...metrics)).toBeLessThan(1);
  const line = await group
    .locator("details")
    .first()
    .evaluate((el) => getComputedStyle(el, "::before").backgroundImage);
  expect(line).toContain("linear-gradient");
});

test("opening and closing questions animate, reduced motion skips both", async ({ page }) => {
  await page.goto("/faq");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const question of [
    page.locator(".group[open] details").first(),
    page.locator(".group").first(),
  ]) {
    for (let i = 0; i < 2; i++) {
      const heights = await question.evaluate(async (el) => {
        const summary = el.querySelector("summary")!;
        const measure = () =>
          el.getBoundingClientRect().height - summary.getBoundingClientRect().height;
        const samples = [measure()];
        summary.click();
        const start = performance.now();
        while (performance.now() - start < 400) {
          await new Promise(requestAnimationFrame);
          samples.push(measure());
        }
        return samples;
      });
      const ends = [heights[0]!, heights.at(-1)!];
      expect(heights.some((h) => h > Math.min(...ends) && h < Math.max(...ends))).toBe(true);
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  const collapsed = await page
    .locator(".group")
    .first()
    .evaluate((el) => {
      const summary = el.querySelector("summary")!;
      summary.click();
      return el.getBoundingClientRect().height === summary.getBoundingClientRect().height;
    });
  expect(collapsed).toBe(true);
});

test("consultation pills keep their focus style and the yellow draft button turns orange", async ({
  page,
  isMobile,
}) => {
  for (const route of ["/faq", "/contact", "/services"]) {
    await page.goto(route);
    const pill = page.locator(".consultation-links a").first();
    await page.keyboard.press("Tab");
    await pill.focus();
    await expect(pill).toHaveCSS("background-color", "rgb(255, 224, 76)");
    if (route === "/contact" && !isMobile) {
      const submit = page.locator("#consult button[type=submit]");
      await expect(submit).toHaveCSS("background-color", "rgb(255, 220, 53)");
      await submit.hover();
      await expect(submit).toHaveCSS("background-color", "rgb(252, 163, 17)");
      await page.mouse.move(0, 0);
      await expect(submit).toHaveCSS("background-color", "rgb(255, 220, 53)");
    }
  }
});

test("a direct link opens its category and keeps the return button usable", async ({
  page,
  isMobile,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/faq#answer-5-1");
  const answer = page.locator(".group[open] > #answer-5-1[open]");
  await expect(answer.locator("summary")).toBeFocused();
  await expect(answer.locator("p")).toBeInViewport();
  expect(errors).toEqual([]);
  await page.getByRole("button", { name: "بازگشت به بالا" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator(isMobile ? "header > .toggle" : "header > a")).toBeFocused();
});

test("opening a question or category closes only its siblings", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/contact", "/services", "/faq"]) {
    await page.goto(path);
    const set = page.locator(path === "/faq" ? ".faq-list > div" : ".questions");
    await set.locator("summary").nth(1).click();
    await expect(set.locator("details[open]")).toHaveCount(1);
    await expect(set.locator("details").nth(1)).toHaveAttribute("open", "");
  }
  const categories = page.locator(".faq-list .group");
  const second = categories.nth(1);
  await second.locator(":scope > summary").click();
  await expect(page.locator(".group[open]")).toHaveCount(1);
  await expect(second).toHaveAttribute("open", "");
  await second.locator("details summary").nth(1).press("Enter");
  await expect(second.locator("details[open]")).toHaveCount(1);
  await expect(second.locator("details").nth(1)).toHaveAttribute("open", "");
  await expect(page.locator(".faq-list > div details").nth(1)).toHaveAttribute("open", "");
  await page.getByRole("searchbox").fill("پروژه");
  await expect(page.locator(".group[open]")).toHaveCount(1);
  await page.getByRole("searchbox").clear();
  await expect(page.locator(".group[open]")).toHaveCount(1);
});
