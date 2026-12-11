export const mainNavigationLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/services", label: "خدمات" },
  { href: "/contact", label: "تماس با ما" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/#works", label: "نمونه کارها" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#pricing", label: "تعرفه‌ها" },
] as const;

export const footerNavigationLinks = [
  ...mainNavigationLinks.slice(0, 4),
  { href: "/#works", label: "پروژه ها" },
  { href: "/#articles", label: "وبلاگ" },
  { href: "/#about", label: "درباره ما" },
  { href: "/#courses", label: "دوره ها" },
  { href: "/contact#contact-form", label: "همکاری" },
  { href: "/#rules", label: "قوانین" },
] as const;
