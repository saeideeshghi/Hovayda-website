"use client";

import { useEffect, useRef, useState } from "react";

export function ArticleContents({ titles }: { titles: string[] }) {
  const sidebar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const article = sidebar.current?.closest("article");
    if (!article) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const sections = titles.map((_, index) => document.getElementById("part-" + index));
    function update() {
      if (!desktop.matches) return;
      const readingLine = Math.max(120, window.innerHeight * 0.22);
      let active = -1;
      for (const [index, section] of sections.entries()) {
        if (section && section.getBoundingClientRect().top <= readingLine) active = index;
      }
      setCurrent(active);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(article);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [titles]);

  useEffect(() => {
    const aside = sidebar.current;
    const link = aside?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!aside || !link || aside.scrollHeight <= aside.clientHeight) return;
    if (link.offsetTop < aside.scrollTop) aside.scrollTop = link.offsetTop;
    else if (link.offsetTop + link.offsetHeight > aside.scrollTop + aside.clientHeight) {
      aside.scrollTop = link.offsetTop + link.offsetHeight - aside.clientHeight;
    }
  }, [current]);

  return (
    <aside ref={sidebar} aria-label="فهرست مقاله">
      <h3>در این مقاله</h3>
      {titles.map((title, index) => (
        <a
          key={title}
          href={"#part-" + index}
          aria-current={current === index ? "location" : undefined}
        >
          <span aria-hidden="true">
            {(index + 1).toLocaleString("fa", { minimumIntegerDigits: 2 })}
          </span>
          {title}
        </a>
      ))}
    </aside>
  );
}
