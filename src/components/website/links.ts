export const links = [
  ["/", "صفحه اصلی"],
  ["/services", "خدمات"],
  ["/portfolio", "نمونه کار‌ها"],
  ["/about", "درباره ما"],
  ["/contact", "تماس با ما"],
  ["/articles", "مقالات"],
  ["/faq", "پرسش‌های متداول"],
] as const;

const [home, services, portfolio, about, contact, articles, faq] = links;
export const footerLinks = [home, services, portfolio, articles, about, contact, faq] as const;

// Static previews include trailing slashes while the app server omits them.
export function pagePath(pathname: string) {
  return pathname.replace(/\/$/, "") || "/";
}
