import { contact } from "@/content/contact";
import Link from "next/link";
export const phone = (
  <a dir="ltr" href={contact.tel}>
    {contact.displayPhone}
  </a>
);
export function ConsultationLinks({
  variant = "services",
}: {
  variant?: "contact" | "services" | "faq";
}) {
  return (
    <div className="consultation-links">
      <Link href={variant === "contact" ? "#consult" : "/contact#consult"}>
        {variant === "faq" ? "درخواست مشاوره" : "ثبت مشاوره"}
      </Link>
      {variant === "faq" ? <a href={contact.tel}>ارتباط با ما</a> : phone}
    </div>
  );
}
