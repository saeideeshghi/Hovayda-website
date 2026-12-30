"use client";
import Image from "next/image";
import Link from "next/link";
import { useCarousel } from "./use-carousel";
import styles from "./home.module.css";
const specialties = [
  {
    id: 1,
    icon: "/assets/icon-3.webp",
    title: "طراحی وبسایت و اپ",
    text: "اپلیکیشن و وب‌سایتی متناسب با نیازتان می‌سازیم تا مخاطب خدمات شما را بشناسد، درخواست بفرستد یا سفارش خود را ثبت کند.",
  },
  {
    id: 0,
    icon: "/assets/icon-2.webp",
    title: "نرم افزار اختصاصی",
    text: "ثبت کارها، دسترسی کاربران و گزارش‌های مدیریتی را در نرم‌افزار یا پنلی متناسب با فرایندهای کسب‌وکارتان یکپارچه می‌کنیم.",
  },
  {
    id: 2,
    icon: "/assets/icon-1.webp",
    title: "شبکه و سخت افزار",
    text: "شبکه، سرور و تجهیزات را بررسی و متناسب با محیط کار آماده می‌کنیم تا کاربران به منابع و سامانه‌های موردنیازشان دسترسی داشته باشند.",
  },
  {
    id: 4,
    icon: "/assets/icon-0.webp",
    title: "اتصال و اتوماسیون",
    text: "داده‌ها را میان سامانه‌ها جابه‌جا می‌کنیم و با ابزارهای اختصاصی، ربات یا افزونه، کارهای تکراری را ساده‌تر می‌کنیم.",
  },
];
export function Expertise() {
  const { index: offset, move, gestures } = useCarousel(specialties.length);
  return (
    <section className="wrap">
      <div className="row">
        <h2>حوزه های تخصص هویدا</h2>
        <Link href="/services">مشاهده تمامی حوزه ها</Link>
      </div>
      <div className={styles.deck} {...gestures}>
        <button aria-label="حوزه قبلی" onClick={() => move(-1)}>
          ‹
        </button>
        {[...specialties.slice(offset), ...specialties.slice(0, offset)].map((s) => (
          <Link
            className={"hovayda-card " + styles.card}
            key={s.id}
            href={"/services#service-" + s.id}
          >
            <div>
              <Image unoptimized src={s.icon} alt="" width={150} height={192} />
              <h3>{s.title}</h3>
            </div>
            <div>
              <p>{s.text}</p>
              <span>جزئیات خدمت</span>
            </div>
          </Link>
        ))}
        <button aria-label="حوزه بعدی" onClick={() => move(1)}>
          ›
        </button>
      </div>
    </section>
  );
}
