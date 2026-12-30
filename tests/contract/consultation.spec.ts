import { test, expect } from "@playwright/test";

test("pending, failure and retry use intercepted responses only", async ({ page }) => {
  const requests: unknown[] = [];
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/api/consultations", async (route) => {
    const req = route.request();
    requests.push(req.postDataJSON());
    if (requests.length === 1) {
      await gate;
      await route.fulfill({ status: 503, json: {} });
    } else await route.fulfill({ status: 201, json: { id: "TEST-42" } });
  });
  await page.goto("/contact?service=5#consult");
  const form = page.locator("#consult");
  await form.getByLabel("نام و نام خانوادگی").fill("کاربر آزمایشی");
  await form.getByLabel("شماره تماس").fill("۰۹۱۲۱۲۳۴۵۶۷");
  const message = form.getByLabel("متن پیام");
  await message.fill("پیام آزمایشی");
  await form.getByRole("button", { name: "ارسال درخواست" }).click();
  await expect(form.getByRole("button")).toBeDisabled();
  await expect(message).toBeDisabled();
  await expect.poll(() => requests.length).toBe(1);
  await form.evaluate((el) => (el as HTMLFormElement).requestSubmit());
  release();
  await expect(form.getByRole("alert")).toBeVisible();
  await expect(message).toHaveValue("پیام آزمایشی");
  await form.getByRole("button", { name: "تلاش دوباره" }).click();
  await expect(form.getByRole("status")).toContainText("TEST-42");
  await expect(message).toHaveValue("");
  const expected = {
    name: "کاربر آزمایشی",
    phone: "09121234567",
    email: null,
    serviceId: 5,
    subject: "اپلیکیشن اندروید",
    message: "پیام آزمایشی",
  };
  expect(requests).toEqual([expected, expected]);
});
