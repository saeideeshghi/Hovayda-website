/* eslint-disable @next/next/no-img-element -- Exact local artwork and sizing from the approved reference. */
import Link from "next/link";
import styles from "./mobile-menu.module.css";
import { Navigation } from "./navigation";
import type { HeaderProps } from "./site-header";
export function HeaderMarkup({
  pastHero,
  overlay,
  openOverlay,
  closeOverlay,
  toggleTheme,
  dark,
  dialogRef,
  handleBackdrop,
  pathname,
}: HeaderProps) {
  return (
    <header id="main-header" className="fixed inset-x-0 top-0 z-40">
      <div
        className={
          pastHero
            ? " border-b border-white/10 bg-[#363535]/50 backdrop-blur-[20px] transition-all duration-300 shadow-md"
            : "mt-2 border-b border-transparent bg-transparent backdrop-blur-0 transition-all duration-300"
        }
        id="header-bg"
      >
        <div
          className={
            pastHero
              ? "flex items-center justify-between px-4 py-2 md:hidden"
              : "flex items-center justify-between px-4 py-3 md:hidden"
          }
          id="header-row-mobile"
        >
          <button
            onClick={() => openOverlay("menu")}
            aria-expanded={overlay === "menu"}
            id="menu-toggle"
            className="inline-flex items-center justify-center p-2"
            aria-label="باز کردن منو"
            type="button"
          >
            <span className="sr-only">{"باز کردن منو"}</span>
            <span className="flex flex-col gap-[4px]">
              <span className="block w-5 h-0.5 bg-[#F8D838] rounded-full"></span>
              <span className="block w-5 h-0.5 bg-[#F8D838] rounded-full"></span>
              <span className="block w-5 h-0.5 bg-[#F8D838] rounded-full"></span>
            </span>
          </button>
          <div className="relative flex items-center gap-3 text-sm">
            <button
              onClick={toggleTheme}
              type="button"
              className="theme-toggle inline-flex items-center justify-center h-8 w-8 rounded-full border border-slate-300/80 cursor-pointer bg-black/20 md:bg-transparent"
              title="حالت شب / روز"
              aria-label="تغییر حالت روشن و تیره"
            >
              <span className={dark === false ? "block" : "block hidden"} data-icon="moon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15.5 4.5A6.5 6.5 0 0 1 11 17.5\n           7 7 0 0 0 15.5 4.5Z"></path>
                </svg>
              </span>
              <span className={dark === true ? "" : "hidden hidden"} data-icon="sun">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <line x1="12" y1="3" x2="12" y2="1"></line>
                  <line x1="12" y1="23" x2="12" y2="21"></line>
                  <line x1="4.22" y1="4.22" x2="2.8" y2="2.8"></line>
                  <line x1="19.78" y1="19.78" x2="21.2" y2="21.2"></line>
                  <line x1="3" y1="12" x2="1" y2="12"></line>
                  <line x1="23" y1="12" x2="21" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="2.8" y2="21.2"></line>
                  <line x1="19.78" y1="4.22" x2="21.2" y2="2.8"></line>
                </svg>
              </span>
            </button>
            <button
              onClick={() => openOverlay("auth")}
              className="text-[13px]"
              data-auth-open=""
              aria-label="ورود / ثبت‌نام"
              type="button"
            >
              {" ورود / ثبت‌نام "}
            </button>
            <button
              onClick={() => openOverlay("auth")}
              className="inline-flex items-center justify-center"
              data-user-menu-trigger=""
              data-user-menu-target="user-menu-mobile"
              aria-label="ورود / ثبت‌نام"
              type="button"
            >
              <img src="/approved-home/contact.png" alt="حساب کاربری" className="w-5 h-5" />
            </button>
            <span className="h-5 w-px bg-[#F8D838]/80"></span>
            <button
              onClick={() => openOverlay("search")}
              aria-expanded={overlay === "search"}
              id="mobile-search-open"
              className="inline-flex items-center justify-center"
              aria-label="جستجو"
              type="button"
            >
              <img src="/approved-home/search.png" alt="جستجو" className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div
          className={
            pastHero
              ? "hidden md:flex items-center justify-between px-8 lg:px-16 py-2"
              : "hidden md:flex items-center justify-between px-8 lg:px-16 py-4"
          }
          id="header-row-desktop"
        >
          <div className="flex items-center gap-6 lg:gap-5">
            <Link href="/" className="shrink-0 flex items-center">
              <img
                src="/approved-home/logo-hoveyda.png"
                alt="Hoveyda logo"
                className="h-10 md:h-12 w-auto"
              />
            </Link>
            <Navigation pathname={pathname} presentation="desktop" />
          </div>
          <div className="relative flex items-center gap-3 md:gap-4 text-sm">
            <button
              onClick={toggleTheme}
              type="button"
              className="theme-toggle inline-flex items-center justify-center h-8 w-8 rounded-full border border-slate-300/80 cursor-pointer bg-black/20 md:bg-transparent"
              title="حالت شب / روز"
              aria-label="تغییر حالت روشن و تیره"
            >
              <span className={dark === false ? "block" : "block hidden"} data-icon="moon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15.5 4.5A6.5 6.5 0 0 1 11 17.5\n           7 7 0 0 0 15.5 4.5Z"></path>
                </svg>
              </span>
              <span className={dark === true ? "" : "hidden hidden"} data-icon="sun">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <line x1="12" y1="3" x2="12" y2="1"></line>
                  <line x1="12" y1="23" x2="12" y2="21"></line>
                  <line x1="4.22" y1="4.22" x2="2.8" y2="2.8"></line>
                  <line x1="19.78" y1="19.78" x2="21.2" y2="21.2"></line>
                  <line x1="3" y1="12" x2="1" y2="12"></line>
                  <line x1="23" y1="12" x2="21" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="2.8" y2="21.2"></line>
                  <line x1="19.78" y1="4.22" x2="21.2" y2="2.8"></line>
                </svg>
              </span>
            </button>
            <button
              onClick={() => openOverlay("auth")}
              className="text-[13px] md:text-sm cursor-pointer transition-colors duration-150 hover:text-[#F8D838]"
              data-auth-open=""
              aria-label="ورود / ثبت‌نام"
              type="button"
            >
              {" ورود / ثبت‌نام "}
            </button>
            <button
              onClick={() => openOverlay("auth")}
              className="relative inline-flex items-center justify-center cursor-pointer group"
              data-user-menu-trigger=""
              data-user-menu-target="user-menu-desktop"
              aria-label="ورود / ثبت‌نام"
              type="button"
            >
              <img
                src="/approved-home/contact.svg"
                alt="حساب کاربری"
                className="w-5 h-5 transition-all duration-150 ease-out opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-75"
              />
              <img
                src="/approved-home/contac2.svg"
                alt="حساب کاربری"
                className="w-5 h-5 absolute transition-all duration-150 ease-out opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
              />
            </button>
            <span className="h-5 w-px bg-[#F8D838]/80"></span>
            <button
              onClick={() => openOverlay("search")}
              aria-expanded={overlay === "search"}
              id="desktop-search-open"
              className="relative inline-flex items-center justify-center cursor-pointer group"
              aria-label="جستجو"
              type="button"
            >
              <img
                src="/approved-home/search.svg"
                alt="جستجو"
                className="w-5 h-5 transition-all duration-150 ease-out opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-75"
              />
              <img
                src="/approved-home/search1.svg"
                alt="جستجو"
                className="w-5 h-5 absolute transition-all duration-150 ease-out opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
              />
            </button>
          </div>
        </div>
      </div>
      <div
        className={
          overlay === "menu"
            ? "fixed inset-0 z-40  md:hidden"
            : "fixed inset-0 z-40 hidden md:hidden"
        }
        ref={overlay === "menu" ? dialogRef : null}
        onClick={handleBackdrop}
        id="mobile-menu-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        tabIndex={-1}
      >
        <div className={styles.backdrop}></div>
        <div className={styles.panel}>
          <div className={styles.brand}>
            <img src="/approved-home/logo-hoveyda.png" alt="هویدا" />
            <button
              type="button"
              id="menu-close"
              onClick={closeOverlay}
              className={styles.close}
              aria-label="بستن منو"
            >
              ×
            </button>
          </div>
          <Navigation pathname={pathname} presentation="mobile" onNavigate={closeOverlay} />
          <div className={styles.actions}>
            <button type="button" onClick={toggleTheme}>
              <span className={styles.icon}>☾</span>
              <span>{dark ? "حالت روشن" : "حالت تیره"}</span>
            </button>
            <button type="button" onClick={() => openOverlay("search")}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <circle cx="10" cy="10" r="7.5" />
                <path d="m16 16 6 6" />
              </svg>
              <span>جست و جو</span>
            </button>
            <button type="button" onClick={() => openOverlay("auth")}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <circle cx="12" cy="6" r="4" />
                <path d="M3 17c0-5 18-5 18 0v3c-3 3-15 3-18 0Z" />
              </svg>
              <span>ورود/ثبت نام</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
