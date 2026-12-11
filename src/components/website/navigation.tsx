import Link from "next/link";

import { mainNavigationLinks as links } from "./navigation-links";

export type NavigationProps = {
  pathname: string;
  presentation: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function Navigation({ pathname, presentation, onNavigate }: NavigationProps) {
  const currentPath = pathname.replace(/\/$/, "") || "/";
  const active = (href: string) => !href.includes("#") && currentPath === href;
  if (presentation === "mobile") {
    return (
      <nav
        aria-label="منوی موبایل"
        className="flex-1 flex flex-col items-center justify-start px-8 pt-6 space-y-6 text-base"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active(href) ? "page" : undefined}
            className={`group flex flex-col items-center gap-2 ${active(href) ? "text-[#F8D838]" : "text-slate-100"}`}
            data-mobile-nav-link=""
          >
            <span className="group-hover:text-[#F8D838] transition-colors duration-200">
              {label}
            </span>
            <span
              className={`h-px w-28 rounded-full transition-colors duration-200 ${active(href) ? "bg-[#F8D838]/80" : "bg-[#F8D838]/30 group-hover:bg-[#F8D838]/80"}`}
            />
          </Link>
        ))}
      </nav>
    );
  }
  return (
    <nav aria-label="منوی اصلی" className="contents">
      <ul className="hidden md:flex items-center gap-2 lg:gap-6 xl:gap-8 text-[13px] lg:text-[15px]">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active(href) ? "page" : undefined}
              className={`group flex flex-col items-center gap-1 whitespace-nowrap ${active(href) ? "pb-2 text-[#F8D838]" : "text-white/90 transform transition-all duration-200 hover:-translate-y-0.5"}`}
            >
              <span className="transition-colors duration-150 group-hover:text-[#F8D838]">
                {label}
              </span>
              <span
                className={`h-2 w-2 rounded-full bg-[#F8D838] transition-opacity duration-150 ${active(href) ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
