"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { links, pagePath } from "./links";
const SiteSearch = dynamic(() => import("./site-search"), {
  loading: () => <p role="status">در حال آماده‌سازی جست‌وجو…</p>,
});
function Navigation({ close }: { close?: () => void }) {
  const path = pagePath(usePathname());
  return (
    <nav aria-label="منوی اصلی">
      {links.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          onClick={close}
          aria-current={
            path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined
          }
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick}>
      <Image src="/assets/logo.webp" alt="هویدا" width={141} height={141} unoptimized />
    </Link>
  );
}
function useHeaderScroll() {
  const pathname = usePathname();
  const [mode, setMode] = useState<"hero" | "compact" | "leaving">("hero");
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    function update() {
      const hero = document.querySelector("main > .hero");
      const compact = hero && hero.getBoundingClientRect().bottom <= 80;
      const nearTop = window.scrollY < 160;
      setMode((previous) => {
        if (compact) return "compact";
        // Only animate out when returning from the compact bar.
        return nearTop || previous === "hero" ? "hero" : "leaving";
      });
      setShowTop(window.scrollY >= window.innerHeight);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return { mode, showTop };
}

function returnToTop() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = window.matchMedia("(max-width: 1100px)").matches
    ? "header > .toggle"
    : "header > a";
  document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
}

export function Header() {
  const { mode, showTop } = useHeaderScroll();
  const menu = useRef<HTMLDialogElement>(null);
  const [searching, setSearching] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width:1101px)");
    const dismiss = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", dismiss);
    return () => desktop.removeEventListener("change", dismiss);
  }, []);
  const close = () => menu.current?.close();
  return (
    <>
      <header data-mode={mode}>
        <Logo />
        <Navigation />
        <div className="header-actions">
          <Link className="button" href="/contact">
            درخواست مشاوره
          </Link>
          <ThemeToggle />
          <Link className="account-link" href="/login" aria-label="ورود/ثبت نام" />
        </div>
        <button
          aria-label="منو"
          aria-haspopup="dialog"
          className="toggle"
          onClick={() => menu.current?.showModal()}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M3 6h24M3 15h24M3 24h24" />
          </svg>
        </button>
        <dialog
          ref={menu}
          onClose={() => setSearching(false)}
          aria-label="منوی سایت"
          onClick={(e) => {
            if (e.target === menu.current) close();
          }}
        >
          <div>
            <div className="row">
              <Logo onClick={close} />
              <button aria-label="بستن" onClick={close} />
            </div>
            {searching ? (
              <>
                <button
                  className="search-back"
                  onClick={() => {
                    setSearching(false);
                    requestAnimationFrame(() => searchButton.current?.focus());
                  }}
                >
                  بازگشت به منو
                </button>
                <SiteSearch close={close} />
              </>
            ) : (
              <>
                <Navigation close={close} />
                <div className="menu-actions">
                  <ThemeToggle menu />
                  <button
                    ref={searchButton}
                    className="search-toggle"
                    onClick={() => {
                      setSearching(true);
                      menu.current?.scrollTo(0, 0);
                    }}
                  >
                    جست و جو
                  </button>
                  <Link className="account-link" href="/login" onClick={close}>
                    ورود/ثبت نام
                  </Link>
                </div>
              </>
            )}
          </div>
        </dialog>
      </header>
      <button
        className="back-to-top"
        type="button"
        aria-label="بازگشت به بالا"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        onClick={returnToTop}
      >
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 11l7-7 7 7M12 4v16" />
        </svg>
      </button>
    </>
  );
}
