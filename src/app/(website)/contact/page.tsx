import type { Metadata } from "next";
import { ContactPageContent } from "@/features/contact/contact-page";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "با تیم تبلیغاتی هویدا در تماس باشید؛ راه‌های ارتباط، درخواست مشاوره و پیشنهاد همکاری.",
};
export default function ContactPage() {
  return <ContactPageContent />;
}
