# وب‌سایت هویدا

پیاده‌سازی محلی با Next.js App Router، React، TypeScript و Tailwind. ظاهر صفحهٔ اصلی تأییدشده، مبنای قالب عمومی صفحات است. صفحات فعلی: `/`، `/services`، `/contact` و `/faq`.

## اجرا و بررسی

Node 24.22.3 و pnpm 11.25.0. نسخهٔ وابستگی‌ها در package.json دقیق و قفل‌شده است.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

بررسی‌ها: `pnpm format:check`، `pnpm lint`، `pnpm typecheck`، `pnpm test:e2e` و `pnpm build`.
قالب‌بندی خودکار: `pnpm format`. مرورگر تست: `pnpm exec playwright install chromium`.

## قالب و توسعهٔ صفحات

`src/app/(website)/layout.tsx` تنها محل ترکیب هدر، main، CTA پایین و فوتر است. صفحات این گروه صرفاً محتوای خودشان را برمی‌گردانند. صفحهٔ جدید را داخل همین گروه بسازید؛ main، هدر یا فوتر تکراری اضافه نکنید.

- `src/components/website`: هدر و منو، راهبری، پنل‌ها، پوسته، PageHero، HeroAction، CTA، فوتر و FAQ مشترک.
- `src/features/home`، `services`، `contact` و `faq`: محتوا، رفتار و بخش‌های اختصاصی هر صفحه.
- `src/content/service-catalog.ts`: شناسه و نام خدمات مشترک؛ فرم تماس به پیاده‌سازی feature خدمات وابسته نیست.
- `src/styles/typography.css`: خانوادهٔ فونت و مقیاس‌های اصلی متن و تیتر در breakpointها.
- `src/styles/tokens.css`: رنگ‌ها، عرض محتوای ۱۱۲۰ پیکسل و زمان حرکت.
- `src/styles/website.css`: فونت‌های اصلی، کلاس‌های عمومی و پوستهٔ روشن/تیرهٔ قالب.

اجزای اختصاصی خانه با Tailwind حفظ شده‌اند تا خروجی تأییدشده تغییر نکند. بعضی اندازه‌های اختصاصی و تزئینی مرجع همچنان در همان کامپوننت هستند. فونت مبنا همان سه فایل واقعی مخزن تأییدشدهٔ صفحهٔ اصلی است؛ فونت متفاوتی برای خدمات یا تماس استفاده نمی‌شود.

## طرح و دارایی‌ها

مرجع خانه: مخزن Hoveida-landing، کامیت `89cd5dfeb15357b4ffc92d2df9019b3a2f248c2d`.
بخش‌های اختصاصی خدمات و تماس از خروجی‌های نهایی `Design/Page` هستند و اجزای تکرارشونده از قالب خانه می‌آیند. `Design` و اصل `Assets` در ریشهٔ پروژه و خارج از پوشهٔ انتشار هستند.

دارایی‌های منبع تأییدشده در `public/approved-home` و تصاویر اختصاصی بهینه‌شدهٔ تماس در `public/assets/contact` قرار دارند. تصاویر تماس از SVG محلی استخراج شده‌اند؛ تصویر صفحه یا متن طرح به‌جای رابط کاربری استفاده نشده است. اصل استخراج‌ها در `Assets/Images/Contact` است.

## وضعیت بخش‌های تعاملی

منو، حالت فعال صفحه، پوستهٔ ماندگار، آکاردئون، حرکت خودکار اسلایدر و کاهش حرکت فعال‌اند. لینک مشاورهٔ خدمات به فرم تماس می‌رود و موضوع را انتخاب می‌کند. لینک‌های اجتماعی طبق درخواست خالی‌اند.

فرم تماس اعتبارسنجی اولیه و تبدیل ارقام فارسی دارد؛ اتصال سرور و سرویس واقعی ضدربات هنوز ساخته نشده‌اند. فرم به‌صراحت اعلام می‌کند که چیزی ارسال نشده است. پنل‌های ورود، جستجو و چت هم رابط نمایشی‌اند و بک‌اند ندارند. صفحهٔ FAQ با جستجوی محلی و دسته‌بندی خدمات فعال است و لینک‌های بیشتر بخوانید به آن متصل‌اند.

این نسخهٔ پیش‌نمایش عمداً noindex است. قبل از راه‌اندازی دامنهٔ اصلی، canonical، robots، sitemap و اتصال‌های بک‌اند باید نهایی شوند.

## انتشار در GitHub Pages

مخزن: https://github.com/saeideeshghi/Hovayda-website

پیش‌نمایش: https://saeideeshghi.github.io/Hovayda-website/

با هر push روی main، workflow فایل `.github/workflows/pages.yml` خروجی استاتیک را می‌سازد و منتشر می‌کند. در Settings → Pages منبع انتشار باید GitHub Actions باشد. دستور ساخت محلی `pnpm build:pages` و بررسی خروجی `node scripts/check-pages.mjs` است. این بررسی از Chromium نصب‌شدهٔ Playwright استفاده می‌کند.

`scripts/build-pages.mjs` مسیر دارایی‌های عمومی را در خروجی استاتیک با نام مخزن هماهنگ می‌کند؛ فایل‌های منبع و اجرای محلی در مسیر ریشه باقی می‌مانند. `NEXT_PUBLIC_BASE_PATH` برای تغییر نام مخزن قابل تنظیم است. حالت سروری همچنان با `pnpm build` و `pnpm start` ساخته و اجرا می‌شود. در Pages سرور Next.js، پردازش فرم و headerهای سفارشی سرور وجود ندارند.

منابع تنظیم انتشار: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)، [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath) و [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

جزئیات توسعهٔ قالب در [راهنمای معماری](docs/architecture/website-template.md) و بررسی‌ها در docs/verification قرار دارند.
