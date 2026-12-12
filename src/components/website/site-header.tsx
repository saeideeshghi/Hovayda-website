"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type RefObject,
} from "react";
import { usePathname } from "next/navigation";
import { HeaderMarkup } from "./header-markup";
import { Panels } from "./header-panels";
import { useWebsiteTheme } from "./use-website-theme";
type Overlay = "menu" | "search" | "auth" | "chat" | null;
export type HeaderProps = {
  pathname: string;
  pastHero: boolean;
  overlay: Overlay;
  openOverlay: (overlay: Overlay) => void;
  closeOverlay: () => void;
  toggleTheme: () => void;
  dark: boolean;
  dialogRef: RefObject<HTMLDivElement | null>;
  handleBackdrop: (event: MouseEvent<HTMLDivElement>) => void;
};
export type PanelProps = Pick<
  HeaderProps,
  "pastHero" | "overlay" | "openOverlay" | "closeOverlay" | "dialogRef" | "handleBackdrop"
> & {
  authTab: "login" | "register";
  setAuthTab: (tab: "login" | "register") => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  message: string;
};
export function SiteHeader() {
  const pathname = usePathname();
  useEffect(() => {
    const alignChat = () => {
      const row = document.getElementById(
        window.innerWidth >= 768 ? "header-row-desktop" : "header-row-mobile",
      );
      const search = row?.querySelector<HTMLElement>('[aria-label="جستجو"]');
      const account = row?.querySelector<HTMLElement>("[data-user-menu-trigger]");
      if (!search || !account) return;
      const a = search.getBoundingClientRect();
      const b = account.getBoundingClientRect();
      const center = (a.left + a.width / 2 + b.left + b.width / 2) / 2;
      document
        .querySelector<HTMLElement>(".website-shell")
        ?.style.setProperty("--chat-left", `${center - 28}px`);
    };
    alignChat();
    const observer = new ResizeObserver(alignChat);
    for (const id of ["header-row-desktop", "header-row-mobile"]) {
      const row = document.getElementById(id);
      if (row) observer.observe(row);
    }
    window.addEventListener("resize", alignChat);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", alignChat);
    };
  }, []);

  const [pastHero, setPastHero] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const { dark, toggleTheme } = useWebsiteTheme();
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeOverlay = useCallback(() => {
    setOverlay(null);
    setMessage("");
  }, []);
  const openOverlay = (value: Overlay) => {
    triggerRef.current = document.activeElement as HTMLElement;
    setMessage("");
    setAuthTab("login");
    setOverlay(value);
  };
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero-section");
      setPastHero(Boolean(hero && window.scrollY > hero.offsetHeight - 80));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  useEffect(() => {
    if (!overlay) return;
    const oldOverflow = document.body.style.overflow;
    if (overlay !== "chat") document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusable = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>("a[href],button,input,textarea,[tabindex='0']") ?? [],
      ).filter((el) => el.getClientRects().length > 0);
    (focusable()[0] ?? dialog)?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOverlay();
      if (event.key !== "Tab") return;
      const elements = focusable();
      const first = elements[0];
      const last = elements.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", keydown);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [overlay, closeOverlay]);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("این بخش هنوز به سرور متصل نشده است؛ اطلاعاتی ارسال نشد.");
  }
  function handleBackdrop(event: MouseEvent<HTMLDivElement>) {
    const root = event.currentTarget;
    if (
      event.target === root ||
      (overlay !== "chat" &&
        (event.target === root.firstElementChild || event.target === root.children[1]))
    )
      closeOverlay();
  }
  return (
    <>
      <HeaderMarkup
        {...{
          pastHero,
          overlay,
          openOverlay,
          closeOverlay,
          toggleTheme,
          dark,
          dialogRef,
          handleBackdrop,
          pathname,
        }}
      />
      <Panels
        {...{
          pastHero,
          overlay,
          openOverlay,
          closeOverlay,
          authTab,
          setAuthTab,
          dialogRef,
          handleSubmit,
          message,
          handleBackdrop,
        }}
      />
    </>
  );
}
