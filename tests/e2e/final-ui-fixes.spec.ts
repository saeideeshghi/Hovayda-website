import { test, expect } from "@playwright/test";

test("FAQ last rows retain the same faded separator on every page", async ({ page }) => {
  for (const path of ["/", "/services", "/contact", "/faq"]) {
    await page.goto(path);
    const separators = await page.locator("[data-faq-item]").evaluateAll((items) =>
      items
        .filter((item) => !item.closest('[aria-hidden="true"]'))
        .map((item) => {
          const s = getComputedStyle(item, "::after");
          return {
            content: s.content,
            height: s.height,
            bottom: s.bottom,
            image: s.backgroundImage,
          };
        }),
    );
    expect(separators.length).toBeGreaterThanOrEqual(3);
    for (const separator of separators) {
      expect(separator.content).toBe('""');
      expect(separator.height).toBe("1px");
      expect(separator.bottom).toBe("0px");
      expect(separator.image).toContain("linear-gradient");
      expect(separator.image).toContain("28.85%");
      expect(separator.image).toContain("64.9%");
    }
  }
});

test("decorative card strokes follow the actual outer frame in both themes", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: info.project.name === "desktop" ? 1440 : 390, height: 900 });
  await page.goto("/");
  for (const dark of [false, true]) {
    if (dark) await page.locator(".theme-toggle:visible").click();
    const geometry = await page.locator("[data-border-decoration]").evaluateAll((cards) =>
      cards.map((card) => {
        const b = card.getBoundingClientRect(),
          s = getComputedStyle(card, "::after");
        return {
          w: b.width,
          h: b.height,
          strokeW: parseFloat(s.width),
          strokeH: parseFloat(s.height),
          insets: [s.top, s.right, s.bottom, s.left],
          radius: s.borderRadius,
          parentRadius: getComputedStyle(card).borderRadius,
          mask: s.maskImage,
        };
      }),
    );
    expect(geometry).toHaveLength(2);
    for (const frame of geometry) {
      expect(frame.strokeW).toBeCloseTo(frame.w, 1);
      expect(frame.strokeH).toBeCloseTo(frame.h, 1);
      expect(frame.insets).toEqual(["0px", "0px", "0px", "0px"]);
      expect(frame.radius).toBe(frame.parentRadius);
      expect(frame.mask).toContain("conic-gradient");
    }
  }
});

test("menus prioritize implemented pages and stay within the viewport", async ({ page }, info) => {
  await page.goto("/faq");
  const expected = ["صفحه اصلی", "خدمات", "تماس با ما", "سوالات متداول"];
  if (info.project.name === "desktop") {
    for (const width of [768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const nav = page.getByRole("navigation", { name: "منوی اصلی", exact: true });
      expect((await nav.locator("a").allTextContents()).map((s) => s.trim()).slice(0, 4)).toEqual(
        expected,
      );
      await expect(nav.getByRole("link", { name: "سوالات متداول", exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  } else {
    await page.getByRole("button", { name: "باز کردن منو" }).click();
    const nav = page.getByRole("navigation", { name: "منوی موبایل", exact: true });
    expect((await nav.locator("a").allTextContents()).map((s) => s.trim()).slice(0, 4)).toEqual(
      expected,
    );
    await page.keyboard.press("Escape");
  }
  expect(
    (await page.getByRole("navigation", { name: "منوی فوتر" }).locator("a").allTextContents())
      .map((s) => s.trim())
      .slice(0, 4),
  ).toEqual(expected);
});

test("contact focus is green and the mobile consultation pill matches the reference", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: info.project.name === "desktop" ? 1440 : 390, height: 900 });
  await page.goto("/contact");
  const input = page.locator("#contact-form textarea");
  await input.focus();
  await expect(input).toHaveCSS("outline-style", "none");
  await expect(input).toHaveCSS("border-color", "rgb(37, 144, 134)");
  await expect(input).toHaveCSS("box-shadow", "rgba(37, 144, 134, 0.25) 0px 0px 0px 2px");
  const pill = page.locator('aside a[href="#contact-form"]').locator("..");
  await expect(pill).toHaveCSS(
    "background-color",
    info.project.name === "desktop" ? "rgb(21, 93, 87)" : "rgb(252, 163, 17)",
  );
});

test("service button label is vertically centered", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/services#seo");
  await expect(page.locator("#service-seo")).toHaveAttribute("aria-selected", "true");
  const offset = await page
    .getByRole("tabpanel")
    .locator("a")
    .evaluate((link) => {
      const a = link.getBoundingClientRect(),
        text = link.querySelector("span")!.getBoundingClientRect();
      return Math.abs(a.top + a.height / 2 - text.top - text.height / 2);
    });
  expect(offset).toBeLessThan(1);
});
