import { test, expect } from "@playwright/test";
import {
  parseConsultation,
  draftUrl,
  submitConsultation,
} from "../../src/features/contact/consultation";
import services from "../../src/content/services.json";

const sample = {
  name: "آزمایش",
  phone: "+989123456789",
  email: null,
  serviceId: 5,
  subject: "اپلیکیشن اندروید",
  message: "سلام & تشکر\nبررسی؟",
};
function data(overrides: Record<string, string> = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: " آزمایش ",
    phone: "+۹۸ (۹۱۲) ٣٤٥-٦٧٨٩",
    subject: sample.subject,
    message: sample.message,
    ...overrides,
  }))
    form.set(key, value);
  return form;
}
test("payload uses stable service IDs and normalizes digits", () => {
  expect(new Set(services.map((service) => service.id)).size).toBe(9);
  expect(parseConsultation(data())).toEqual({ value: sample });
  expect(parseConsultation(data({ phone: "", email: "user@example.com", subject: "" }))).toEqual({
    value: { ...sample, phone: null, email: "user@example.com", subject: null, serviceId: null },
  });
  for (const field of ["name", "message"])
    expect(parseConsultation(data({ [field]: "  " }))).toMatchObject({ field });
  expect(parseConsultation(data({ subject: "unknown" }))).toMatchObject({ field: "subject" });
});
test("email draft encodes the message without sending it", () => {
  const uri = new URL(draftUrl(sample));
  expect(uri.protocol).toBe("mailto:");
  expect(uri.searchParams.get("body")).toContain(sample.message);
  expect(uri.searchParams.get("subject")).toBe(sample.subject);
});
test("opt-in transport requires acknowledgement and rejects redirects or external destinations", async () => {
  const signal = new AbortController().signal;
  let calls = 0;
  const send: typeof fetch = async (url, options) => {
    calls++;
    expect(url).toBe("/api/consultations");
    expect(options?.method).toBe("POST");
    expect(options?.redirect).toBe("error");
    expect(JSON.parse(String(options?.body))).toEqual(sample);
    return Response.json({ id: "test-1" }, { status: 201 });
  };
  for (const endpoint of ["//example.com", "https://example.com", "/\\example.com"]) {
    await expect(submitConsultation(sample, endpoint, signal, send)).rejects.toThrow();
  }
  expect(calls).toBe(0);
  await expect(submitConsultation(sample, "/api/consultations", signal, send)).resolves.toEqual({
    id: "test-1",
  });
  for (const response of [
    new Response("", { status: 500 }),
    Response.json({}),
    new Response("<html/>"),
  ]) {
    await expect(
      submitConsultation(sample, "/api/consultations", signal, async () => response),
    ).rejects.toThrow();
  }
});
test("invalid contact details retain the draft and focus the affected field", async ({ page }) => {
  await page.goto("/contact?service=5#consult");
  const form = page.locator("#consult");
  await form.getByLabel("نام و نام خانوادگی").fill("آزمایش");
  await form.getByLabel("متن پیام").fill("درخواست مشاوره");
  await form.getByLabel("شماره تماس").fill("abc");
  await form.getByRole("button").click();
  await expect(form.getByLabel("شماره تماس")).toBeFocused();
  await expect(form.getByLabel("شماره تماس")).toHaveAttribute("aria-invalid", "true");
  await form.getByLabel("شماره تماس").fill("۰۹۱۲۱۲۳۴۵۶۷");
  await form.getByLabel("آدرس ایمیل").fill("abc");
  await form.getByRole("button").click();
  await expect(form.getByLabel("آدرس ایمیل")).toBeFocused();
  await expect(form.getByLabel("متن پیام")).toHaveValue("درخواست مشاوره");
});
