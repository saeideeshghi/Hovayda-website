import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/features/account/login-form";
import styles from "@/features/account/login.module.css";

export const metadata = { title: "ورود و ثبت نام" };

export default function LoginPage() {
  return (
    <main id="main" className={styles.page}>
      <section className={styles.panel} aria-labelledby="login-title">
        <Link
          className={styles.home}
          href="/"
          aria-label="بازگشت به صفحه اصلی"
          title="بازگشت به صفحه اصلی"
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3z" />
          </svg>
        </Link>
        <div className={styles.brand}>
          <Link href="/" aria-label="هویدا">
            <Image src="/assets/logo.webp" width={307} height={307} alt="" unoptimized preload />
          </Link>
          <p>تیم تبلیغاتی هویدا</p>
        </div>
        <div className={styles.content}>
          <h1 id="login-title">خوش آمدید !</h1>
          <p>لطفاً شماره موبایلتان را وارد کنید تا بتوانیم با شما در ارتباط باشیم.</p>
          <LoginForm />
          <div className={styles.providers}>
            <Image src="/assets/providers.svg" alt="" width={249} height={51} unoptimized />
          </div>
        </div>
      </section>
    </main>
  );
}
