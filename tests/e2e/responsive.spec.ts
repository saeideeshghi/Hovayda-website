import { test, expect } from "@playwright/test";
import projects from "../../src/content/projects.json";
import articles from "../../src/content/articles.json";

const routes = [
  "/",
  "/services",
  "/login",
  "/portfolio",
  "/about",
  "/contact",
  "/articles",
  "/faq",
  ...projects.map(({ slug }) => "/portfolio/" + slug),
  ...articles.map(({ slug }) => "/articles/" + slug),
];

test("all page templates fit at breakpoints and interactive elements remain reachable", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths = isMobile
    ? [320, 360, 390, 440, 600, 760]
    : [761, 820, 960, 1024, 1100, 1101, 1280, 1440, 1920];
  for (const path of routes) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const issues = await page.evaluate(() => {
        const { clientWidth, scrollWidth } = document.documentElement;
        const outside = Array.from(
          document.querySelectorAll<HTMLElement>(
            "header a, main a, main button, main input, main select, main textarea, main summary, footer a, h1, h2, h3",
          ),
        )
          .filter((el) => {
            if (!el.checkVisibility() || el.closest("dialog:not([open])")) return false;
            const rect = el.getBoundingClientRect();
            return rect.width && (rect.left < -1 || rect.right > clientWidth + 1);
          })
          .map((el) => el.outerHTML.slice(0, 100));
        if (scrollWidth > clientWidth) outside.push("horizontal scrolling");
        return outside;
      });
      expect.soft(issues, path + " at " + width).toEqual([]);
    }
    if (isMobile) continue;
    const target = page
      .locator(
        "main #login-form button[type=submit],main .project .button,main .reading .button,main .articles.index .grid a,main .gallery a,main .faq-help a,main .why a,main .service a,main .contact a[href^='mailto:']",
      )
      .first();
    const visual = () =>
      target.evaluate((el) => {
        const css = getComputedStyle(el);
        return [
          css.color,
          css.backgroundColor,
          css.transform,
          css.textDecorationLine,
          el.querySelector(".picture span")?.checkVisibility({ opacityProperty: true }),
        ];
      });
    await page.mouse.move(0, 0);
    const before = await visual();
    await target.hover();
    expect.soft(await visual(), path + " hover").not.toEqual(before);
    await page.mouse.move(0, 0);
    expect.soft(await visual(), path + " hover exit").toEqual(before);
  }
});

test("article title, table of contents and related links match each article", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(90000);
  for (const article of articles) {
    await page.goto("/articles/" + article.slug);
    await expect(page.locator("h1")).toHaveText(article.title);
    await expect(page.locator("h1 em")).toHaveCSS("color", "rgb(255, 220, 53)");
    const toc = page.locator(".reading aside a");
    if (isMobile) await expect(toc.first()).toBeHidden();
    else {
      await expect(toc).toHaveCount(article.sections.length);
      await toc.nth(1).click();
      await expect(page.locator("#part-1")).toBeInViewport();
      await expect(toc.nth(1)).toHaveAttribute("aria-current", "location");
      await expect(toc.first()).toBeInViewport();
      await page.locator("#part-2").evaluate((el) => el.scrollIntoView());
      await expect(toc.nth(2)).toHaveAttribute("aria-current", "location");
      await expect(toc.first()).toBeInViewport();
      const originalSize = page.viewportSize()!;
      await page.setViewportSize({ width: 844, height: 390 });
      const extraHeight = await page
        .locator(".reading aside")
        .evaluate((el) => el.scrollHeight - el.clientHeight);
      expect(extraHeight, article.slug).toBe(0);
      await page.setViewportSize(originalSize);
    }
    const card = page.locator(".related .grid a").first();
    const cardPath = await card.getAttribute("href");
    const linked = articles.find((item) => "/articles/" + item.slug === cardPath);
    await expect(card.locator(".picture span")).toHaveText(linked!.title);
    await expect(card.locator(".picture span")).toHaveCSS("opacity", "0");
    if (!isMobile) {
      await card.hover();
      await expect(card.locator(".picture span")).toHaveCSS("opacity", "1");
    }
  }
});

test("portfolio filters and form controls provide feedback", async ({ page, isMobile }) => {
  await page.goto("/portfolio");
  const category = page.getByRole("button", { name: "شبکه و سخت‌افزار" });
  await category.click();
  await expect(category).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "نمایش نمونه‌های بیشتر" }).click();
  await expect(page.locator(".gallery a")).toHaveCount(projects.length);
  await page.goto("/contact");
  const name = page.getByLabel("نام و نام خانوادگی");
  if (!isMobile) {
    await name.hover();
    await expect(name).toHaveCSS("border-top-color", "rgb(37, 144, 134)");
  }
  await name.focus();
  await expect(name).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.goto("/faq");
  const categoryHeader = page.locator(".group > summary").first();
  await expect
    .poll(() => categoryHeader.evaluate((el) => getComputedStyle(el, "::after").maskImage))
    .toContain("chevron-double.svg");
});

test("footer symbols retain the proportions of the exported SVG", async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 956 });
  await page.goto("/");
  const strip = page.locator("footer .social");
  await strip.scrollIntoViewIfNeeded();
  const ratio = await strip.evaluate((element) => element.clientWidth / element.clientHeight);
  expect(Math.abs(ratio - 185 / 52)).toBeLessThan(0.06);
});

test("contact fields use one focus border and the subject picker supports keyboard selection", async ({
  page,
}) => {
  await page.goto("/contact#consult");
  const fields = page.locator("#consult input,#consult select,#consult textarea");
  await expect(fields).toHaveCount(5);
  for (const field of await fields.all()) {
    await field.focus();
    await expect(field).toHaveCSS("border-top-width", "1px");
    await expect(field).toHaveCSS("border-top-color", "rgb(21, 105, 96)");
    await expect(field).toHaveCSS("box-shadow", "none");
    await expect(field).toHaveCSS("outline-style", "none");
  }
  const subject = page.getByRole("combobox", { name: "موضوع" });
  await subject.click();
  await expect(page.locator("select:open")).toHaveCount(1);
  await subject.press("Escape");
  await expect(page.locator("select:open")).toHaveCount(0);
  await subject.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(subject).toHaveValue("سایر موارد");
});
