import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "هویدا | تیم نرم‌افزار و زیرساخت", template: "%s | هویدا" },
  robots: { index: false, follow: false },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Restore the saved palette before the browser paints the page. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("hovayda-home-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}',
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          رفتن به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  );
}
