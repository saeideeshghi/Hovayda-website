import { test, expect, type Locator, type Page } from "@playwright/test";

test("portfolio categories can be shared and restored with Back without dropping other parameters", async ({
  page,
}) => {
  await page.goto("/portfolio?ref=home");
  const automation = page.getByRole("button", { name: "اتصال و اتوماسیون" });
  const cards = page.locator(".gallery a");
  await automation.click();
  await expect(cards).toHaveCount(1);
  expect(new URL(page.url()).searchParams.get("category")).toBe("automation");
  await page.reload();
  await expect(automation).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveAttribute("href", "/portfolio/payampar");
  await page.getByRole("button", { name: "نمایش نمونه‌های بیشتر" }).click();
  await expect(page).toHaveURL(/\/portfolio\?ref=home$/);
  await page.goBack();
  await expect(cards).toHaveCount(1);
  await page.goForward();
  await expect(cards).toHaveCount(9);
});

test("unknown categories fall back to the full gallery", async ({ page }) => {
  await page.goto("/portfolio?category=retired");
  await expect(page.getByRole("button", { name: "همه پروژه‌ها" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".gallery a")).toHaveCount(9);
});

async function swipe(page: Page, section: Locator, dx: number, dy = 0) {
  await section.scrollIntoViewIfNeeded();
  const box = await section.boundingBox();
  if (!box) throw new Error("Slider is missing");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 5; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + (dx * i) / 5, y: y + (dy * i) / 5 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  } finally {
    await session.detach();
  }
}

test.describe("touch gestures in RTL", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 900 }, reducedMotion: "reduce" });
  test("horizontal gestures cycle through projects, vertical gestures leave the active project alone", async ({
    page,
  }) => {
    await page.goto("/");
    const region = page.getByRole("region", { name: "پروژه های شاخص" });
    const detail = region.getByRole("link", { name: "مطالعه جزئیات پروژه" });
    await swipe(page, region, 110);
    await expect(detail).toHaveAttribute("href", "/portfolio/arashkala");
    await swipe(page, region, 60, -110);
    await expect(detail).toHaveAttribute("href", "/portfolio/arashkala");
    await swipe(page, region, -110);
    await swipe(page, region, -110);
    await expect(detail).toHaveAttribute("href", "/portfolio/virock");
  });
  test("mobile users can reach the hidden articles and specialties", async ({ page }) => {
    await page.goto("/");
    const expertise = page
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "حوزه های تخصص هویدا" }) });
    const first = expertise.locator('a[href="/services#service-1"]');
    await expect(first).toBeHidden();
    await swipe(page, expertise, -115);
    await expect(first).toBeVisible();
    const list = page.locator(".preview .slider");
    await swipe(page, list, -115);
    await expect(list.locator('a[href="/articles/software"]')).toBeVisible();
  });
});
test("FAQ ignores spaces and Persian formatting marks just like an empty query", async ({
  page,
}) => {
  await page.goto("/faq");
  const input = page.getByRole("searchbox");
  await input.fill("تراکنش");
  await input.fill("  ــ‌  ");
  await expect(page.getByRole("button", { name: "بیشتر بخوانید" })).toBeVisible();
  await expect(page.locator("details.group[open]")).toHaveCount(1);
});

test("returning to the base portfolio URL clears the previous selection", async ({ page }) => {
  await page.goto("/portfolio");
  await page.getByRole("button", { name: "اتصال و اتوماسیون" }).click();
  await expect(page.locator(".gallery a")).toHaveCount(1);
  await page.locator('footer a[href="/portfolio"]').click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(page.locator(".gallery a")).toHaveCount(9);
});
