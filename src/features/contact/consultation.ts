import services from "../../content/services.json";
import { contact } from "../../content/contact";

export type Consultation = {
  name: string;
  phone: string | null;
  email: string | null;
  serviceId: number | null;
  subject: string | null;
  message: string;
};
export type FieldError = { field: Exclude<keyof Consultation, "serviceId">; error: string };
export const limits = { name: 120, phone: 32, email: 254, message: 1200 };
export const otherSubject = "سایر موارد";

export function parseConsultation(data: FormData): { value: Consultation } | FieldError {
  const read = (key: keyof Consultation) => String(data.get(key) ?? "").trim();
  const name = read("name");
  const message = read("message");
  const email = read("email") || null;
  const subject = read("subject") || null;
  const service = services.find((s) => s.title === subject);
  const phone =
    read("phone")
      .replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) & 15))
      .replace(/[\s()\-]/g, "") || null;
  if (!name || name.length > limits.name)
    return { field: "name", error: "نام و نام خانوادگی را وارد کنید." };
  if (!phone && !email) return { field: "phone", error: "شماره تماس یا ایمیل را وارد کنید." };
  if (phone && !/^\+?[0-9]{7,15}$/.test(phone))
    return { field: "phone", error: "شماره تماس باید بین ۷ تا ۱۵ رقم باشد." };
  if (email && (email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    return { field: "email", error: "آدرس ایمیل را بررسی کنید." };
  if (subject && !service && subject !== otherSubject)
    return { field: "subject", error: "موضوع را از فهرست انتخاب کنید." };
  if (!message || message.length > limits.message)
    return { field: "message", error: "متن پیام را بین ۱ تا ۱۲۰۰ نویسه وارد کنید." };
  return { value: { name, phone, email, serviceId: service?.id ?? null, subject, message } };
}

export function draftUrl(input: Consultation) {
  const body = [input.name, input.phone, input.email, input.message].filter(Boolean).join("\n");
  return (
    "mailto:" +
    contact.email +
    "?subject=" +
    encodeURIComponent(input.subject ?? "درخواست مشاوره") +
    "&body=" +
    encodeURIComponent(body)
  );
}

// No endpoint is enabled in the static site. Accept only a local path when configured.
export async function submitConsultation(
  input: Consultation,
  endpoint: string,
  signal: AbortSignal,
  send: typeof fetch = fetch,
): Promise<{ id: string }> {
  if (!/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/?$/.test(endpoint))
    throw new Error("Invalid consultation endpoint");
  const response = await send(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(input),
    redirect: "error",
    mode: "same-origin",
    signal,
  });
  if (!response.ok) throw new Error("Consultation request rejected");
  const receipt: unknown = await response.json();
  if (
    !receipt ||
    typeof receipt !== "object" ||
    !("id" in receipt) ||
    typeof receipt.id !== "string" ||
    !receipt.id.trim()
  )
    throw new Error("Missing consultation receipt");
  return { id: receipt.id };
}
