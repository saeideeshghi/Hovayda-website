import type { Metadata } from "next";
import { FaqPageContent } from "@/features/faq/faq-page";

export const metadata: Metadata = {
  title: "سوالات متداول",
  description: "پاسخ به سوالات متداول درباره شروع همکاری، خدمات هویدا، تولید محتوا، تبلیغات و سئو.",
};
export default function FaqPage() {
  return <FaqPageContent />;
}
