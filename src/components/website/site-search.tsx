"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links, pagePath } from "./links";
import { normalize } from "@/content/normalize";
import articles from "@/content/articles.json";
import projects from "@/content/projects.json";
import services from "@/content/services.json";
import { faqSections } from "@/content/questions";
import styles from "./site-search.module.css";

function entry(title: string, href: string, type: string, description = "") {
  return { title, href, type, label: normalize(title), body: normalize(description) };
}
const index = [
  ...links.map(([href, title]) => entry(title, href, "صفحه")),
  ...services.map((s) => entry(s.title, "/services#service-" + s.id, "خدمت", s.text)),
  ...projects.map((p) => entry(p.title, "/portfolio/" + p.slug, "پروژه", p.intro + " " + p.text)),
  ...articles.map((a) =>
    entry(a.title, "/articles/" + a.slug, "مقاله", a.category + " " + a.intro),
  ),
  ...faqSections.flatMap((group) =>
    group.items.map((item) => entry(item.question, "/faq#" + item.id, "پرسش", item.answer)),
  ),
];
export default function SiteSearch({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const path = pagePath(usePathname());
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const term = normalize(query);
  const matches = term
    ? index
        .filter((item) => item.label.includes(term) || item.body.includes(term))
        .sort((a, b) => Number(b.label.includes(term)) - Number(a.label.includes(term)))
    : [];
  return (
    <div className={styles.search}>
      <input
        type="search"
        ref={input}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="جست‌وجو در سایت"
        placeholder="نام خدمت، پروژه یا مقاله"
      />
      <p role="status">
        {term
          ? matches.length
            ? matches.length.toLocaleString("fa") + " نتیجه"
            : "نتیجه‌ای پیدا نشد"
          : ""}
      </p>
      {matches.map((item) => {
        const [route, fragment] = item.href.split("#");
        const label = (
          <>
            <small>{item.type}</small>
            {item.title}
          </>
        );
        if (route === path && fragment) {
          const hash = "#" + fragment;
          return (
            <a
              key={item.href}
              href={hash}
              onClick={() => {
                close();
                if (location.hash === hash) window.dispatchEvent(new Event("reselect-section"));
              }}
            >
              {label}
            </a>
          );
        }
        return (
          <Link key={item.href} href={item.href} prefetch={false} onClick={close}>
            {label}
          </Link>
        );
      })}
    </div>
  );
}
