import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "هویدا", template: "%s | هویدا" },
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {["Peyda-clean.ttf", "Kalameh-clean.ttf", "danstevis.otf"].map((file) => (
          <link
            key={file}
            rel="preload"
            href={`/approved-home/fonts/${file}`}
            as="font"
            type={file.endsWith("otf") ? "font/otf" : "font/ttf"}
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>
        <a className="skip-link" href="#main">
          رفتن به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  );
}
