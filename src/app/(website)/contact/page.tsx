import { Hero } from "@/components/website/hero";
import { phone, ConsultationLinks } from "@/components/website/consultation-links";
import { Questions } from "@/components/website/questions";
import { contact } from "@/content/contact";
import Image from "next/image";
import Form from "@/features/contact/form";
export const metadata = { title: "تماس با ما" };
export default function Contact() {
  return (
    <>
      <Hero
        variant="contact"
        image="/assets/contact.webp"
        title={
          <>
            با <em>هویدا</em> در تماس باشید
          </>
        }
        description="یک گفت‌وگوی ساده، شروع یک همکاری جدی"
      >
        <div className="glass">
          <div>
            <i className="call-icon" aria-hidden="true" />
            {phone}
            <small>تماس مستقیم</small>
          </div>
          <div>
            <span aria-hidden="true" />
            <a href={"mailto:" + contact.email}>{contact.email}</a>
            <small>ارسال پیام</small>
          </div>
        </div>
      </Hero>
      <section className="wrap contact-content">
        <p>
          لازم نیست از قبل نام ابزار، جزئیات فنی یا بودجه دقیق را بدانید. برایمان بنویسید امروز چه
          کاری انجام می‌دهید، کجا وقت می‌گیرد و دوست دارید چه تغییری ایجاد شود. تیم هویدا براساس
          اطلاعات اولیه، نیازتان را بررسی می‌کند تا درباره مسیر مناسب، محدوده همکاری و قدم بعدی با
          شما گفت‌وگو کنیم.
        </p>
        <Form />
      </section>
      <div className="contact-bottom">
        <aside>
          <Image alt="" width={275} height={275} src="/assets/phone.webp" unoptimized />
          <div>
            <ConsultationLinks variant="contact" />
            <p>
              مشتاق <span>شنیدن</span> صدای شما هستیم
            </p>
          </div>
        </aside>
        <Questions page="contact" />
      </div>
    </>
  );
}
