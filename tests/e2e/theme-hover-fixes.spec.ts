import { test, expect } from "@playwright/test";

test("consultation and footer links use the reference hover and focus states", async ({
  page,
}, info) => {
  await page.goto("/");
  const cta = page.locator("main>section:last-child a");
  await cta.scrollIntoViewIfNeeded();
  await expect(cta).toHaveCSS("color", "rgb(255, 224, 76)");
  if (info.project.name === "desktop") await cta.hover();
  else await cta.focus();
  await expect(cta).toHaveCSS("color", "rgb(92, 201, 191)");
  await expect(cta.locator('[aria-hidden="true"]')).toHaveCSS(
    "background-color",
    "rgb(92, 201, 191)",
  );
  const link = page.locator("footer").getByRole("link", { name: "خدمات", exact: true });
  if (info.project.name === "desktop") await link.hover();
  else await link.focus();
  await expect(link).toHaveCSS("color", "rgb(255, 224, 76)");
  const marker = link.locator("span").last();
  await expect(marker).toHaveCSS("border-radius", "50%");
  await expect(marker).toHaveCSS("height", "6px");
  await expect(marker).toHaveCSS("width", "6px");
});

test("dark expertise text and article overlays remain readable", async ({ page }, info) => {
  await page.goto("/");
  await page.locator(".theme-toggle:visible").click();
  await expect(page.locator(".website-shell")).toHaveAttribute("data-mode", "dark");
  const cards = page.locator("#expertise article");
  await expect(cards.first().locator("h3")).toHaveCSS("color", "rgb(241, 245, 249)");
  await expect(cards.first().locator("p")).toHaveCSS("color", "rgb(203, 213, 225)");
  await expect(cards.first().getByRole("button")).toHaveCSS("color", "rgb(94, 234, 212)");
  for (let i = 0; i < 4; i++) {
    const card = cards.nth(i);
    const contrast = await card.evaluate((el) => {
      const ctx = document.createElement("canvas").getContext("2d")!;
      const luminance = (color: string) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const d = ctx.getImageData(0, 0, 1, 1).data;
        const channels = [d[0]!, d[1]!, d[2]!].map((c) => {
          const s = c / 255;
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
      };
      const background = luminance(getComputedStyle(el).backgroundColor);
      return [...el.querySelectorAll("h3,p,button")].map((e) => {
        const text = luminance(getComputedStyle(e).color);
        return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05);
      });
    });
    for (const ratio of contrast) expect(ratio).toBeGreaterThanOrEqual(4.5);
  }
  const article = page.locator("[data-article-card]").first();
  await article.scrollIntoViewIfNeeded();
  if (info.project.name === "desktop") await article.hover();
  else await article.getByRole("button").focus();
  await expect(article.locator("[data-article-title]")).toHaveCSS("color", "rgb(94, 234, 212)");
  await expect(article.locator("[data-article-overlay] h3")).toHaveCSS(
    "color",
    "rgb(255, 224, 76)",
  );
});

test("FAQ typography and state colors are shared on all pages in both themes", async ({
  page,
}, info) => {
  test.setTimeout(90000);
  const width = info.project.name === "desktop" ? 1440 : 390;
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/");
  for (const dark of [false, true]) {
    const styles = [];
    for (const [route, title] of [
      ["/", "home-faq-title"],
      ["/services", "services-faq-title"],
      ["/contact", "contact-faq-title"],
    ] as const) {
      await page.evaluate(
        (value) => localStorage.setItem("hovayda-home-theme", value),
        dark ? "dark" : "light",
      );
      await page.goto(route);
      await expect(page.locator(".website-shell")).toHaveAttribute(
        "data-mode",
        dark ? "dark" : "light",
      );
      await expect(page.locator("[data-faq-trigger]").first()).toHaveCSS(
        "color",
        dark ? "rgb(94, 234, 212)" : "rgb(21, 93, 87)",
      );
      await page.evaluate(() => document.fonts.ready);
      const snapshot = await page.evaluate((id) => {
        const get = (el: Element) => {
          const s = getComputedStyle(el);
          return { font: s.fontFamily, size: s.fontSize, line: s.lineHeight, color: s.color };
        };
        return {
          heading: get(document.getElementById(id)!),
          question: get(document.querySelector("[data-faq-trigger]")!),
          answer: get(document.querySelector("[data-faq-body]")!),
        };
      }, title);
      styles.push(snapshot);
      if (dark) {
        await expect(page.locator("[data-faq-trigger]").first()).toHaveCSS(
          "color",
          "rgb(94, 234, 212)",
        );
        await expect(page.locator("[data-faq-body]").first()).toHaveCSS(
          "color",
          "rgb(94, 234, 212)",
        );
      }
    }
    expect(styles[1]).toEqual(styles[0]);
    expect(styles[2]).toEqual(styles[0]);
  }
});

test("service copy starts at the top and its button follows the text", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const service of ["seo", "content"]) {
    await page.goto("/services#" + service);
    await expect(page.locator(`#service-${service}`)).toHaveAttribute("aria-selected", "true");
    const panel = page.getByRole("tabpanel");
    await panel.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        panel.evaluate((el) => {
          const box = el.getBoundingClientRect(),
            p = el.querySelector("p")!.getBoundingClientRect();
          return Math.abs(p.top - box.top - 32);
        }),
      )
      .toBeLessThan(2);
    const gap = await panel.evaluate(
      (el) =>
        el.querySelector("a")!.getBoundingClientRect().top -
        el.querySelector("p")!.getBoundingClientRect().bottom,
    );
    expect(gap).toBeGreaterThanOrEqual(20);
    expect(gap).toBeLessThanOrEqual(28);
  }
});
