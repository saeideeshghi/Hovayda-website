/* eslint-disable @next/next/no-img-element -- Original local artwork from the approved design. */
import Link from "next/link";
import { footerNavigationLinks } from "./navigation-links";
import styles from "./site-footer.module.css";
import { contactDetails } from "./contact-details";
export function SiteFooter() {
  return (
    <footer className="bg-[#5A5752] text-[#F5F2E9] pt-10 md:pt-12 pb-6" id="site-footer">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-10 md:gap-12 md:items-center md:justify-between text-right">
          <div className="flex-1 flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <img
                src="/approved-home/logo-hoveyda.png"
                alt="هویدا"
                className="h-12 md:h-15 w-auto"
              />
              <h3 className="font-signature text-lg md:text-4xl">
                <span className="font-signature text-[#F8D838]">{" تیم تبلیغاتی هویدا"}</span>
              </h3>
            </div>
            <p className="max-w-xl text-[14px] md:text-[15px] leading-relaxed text-[#E2DFD4] text-center md:text-justify">
              {
                " در هویدا، ما طراحی را فقط برای زیبا کردن نمی‌دانیم؛ هر پروژه فرصتی‌ست برای ساختن هویتی که ماندگار بماند و تأثیر بگذارد. با ترکیب خلاقیت، دقت و شناخت برند، کمک می‌کنیم صدای واقعی کسب‌وکارت شنیده شود؛ چون زمانش رسیده هویدا شوی. "
              }
            </p>
          </div>
          <div className="flex-1 flex flex-col items-center text-[12px] md:text-[13px]">
            <nav
              aria-label="منوی فوتر"
              className={`${styles.navigation} grid grid-cols-2 gap-x-14 md:gap-x-20 gap-y-3`}
            >
              {footerNavigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-end flex-row-reverse gap-2 transition-colors duration-300"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
          <div className={`${styles.social} flex-1 flex flex-col items-center gap-4`}>
            <div className="flex items-center gap-3">
              <span
                className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#F5F2E9]/50 overflow-hidden transition-colors duration-300 hover:border-[#FCA311]"
                aria-label="Instagram"
              >
                <img
                  src="/approved-home/insta icon.svg"
                  alt="Instagram"
                  className="w-6 h-6 opacity-100 transition-opacity duration-200 group-hover:opacity-0"
                />
                <img
                  src="/approved-home/icon-instagram-yellow.svg"
                  alt=""
                  className="absolute inset-0 m-auto w-6 h-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </span>
              <span
                className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#F5F2E9]/50 overflow-hidden transition-colors duration-300 hover:border-[#FCA311]"
                aria-label="Telegram"
              >
                <img
                  src="/approved-home/telegram icon.svg"
                  alt="Telegram"
                  className="w-6 h-6 opacity-100 transition-opacity duration-200 group-hover:opacity-0"
                />
                <img
                  src="/approved-home/icon-telegram-yellow.svg"
                  alt=""
                  className="absolute inset-0 m-auto w-6 h-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </span>
              <span
                className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#F5F2E9]/50 overflow-hidden transition-colors duration-300 hover:border-[#FCA311]"
                aria-label="WhatsApp"
              >
                <img
                  src="/approved-home/watsup icon.svg"
                  alt="WhatsApp"
                  className="w-6 h-6 opacity-100 transition-opacity duration-200 group-hover:opacity-0"
                />
                <img
                  src="/approved-home/icon-whatsapp-yellow.svg"
                  alt=""
                  className="absolute inset-0 m-auto w-6 h-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </span>
            </div>
            <div className={`${styles.phone} text-[13px] md:text-[16px] font-medium`}>
              <a href={contactDetails.phoneHref} dir="ltr">
                {contactDetails.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t-[3px] border-solid [border-image-source:linear-gradient(90deg,rgba(104,104,101,0.2)_0%,rgba(207,182,62,0.2)_17.31%,rgba(255,224,76,0.2)_80.29%,rgba(104,104,101,0.2)_100%)] [border-image-slice:1] text-[12px] md:text-[14px] md:text-right text-[#FFE04C]/40 sm:text-center">
          {" تمامی حقوق این وب‌سایت متعلق به تیم تبلیغاتی هویدا و همکارانش است. "}
        </div>
      </div>
    </footer>
  );
}
