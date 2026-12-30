import { normalize } from "@/content/normalize";

export type LoginRequest = { phone: string };
export type LoginValidation = { request: LoginRequest } | { error: string };

export function parseLoginPhone(value: string): LoginValidation {
  const phone = normalize(value)
    .replace(/-/g, "")
    .replace(/^(?:\+98|0098)/, "0");
  if (!/^09\d{9}$/.test(phone)) {
    return { error: "شماره موبایل را با ۰۹ و در ۱۱ رقم وارد کنید." };
  }
  return { request: { phone } };
}
