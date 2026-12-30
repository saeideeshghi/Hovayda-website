"use client";
import { ConsultationLinks } from "@/components/website/consultation-links";
import { normalize } from "@/content/normalize";
import { useEffect, useState } from "react";
import { faqSections, findQuestion } from "@/content/questions";

import { Hero } from "@/components/website/hero";
export default function FAQ() {
  const [search, setSearch] = useState("");
  const query = normalize(search);
  const [more, expand] = useState(false);
  const [target, setTarget] = useState("");
  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      if (!findQuestion(id)) {
        setTarget("");
        return;
      }
      const current = document.getElementById(id);
      if (current instanceof HTMLDetailsElement) {
        current.open = true;
        const category = current.closest("details.group");
        if (category instanceof HTMLDetailsElement) category.open = true;
        current.querySelector("summary")?.focus({ preventScroll: true });
        current.scrollIntoView({ block: "center" });
      }
      setSearch("");
      setTarget(id);
      expand(true);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("reselect-section", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("reselect-section", sync);
    };
  }, []);
  useEffect(() => {
    if (!target) return;
    const answer = document.getElementById(target);
    if (!answer) return;
    answer.querySelector("summary")?.focus({ preventScroll: true });
    answer.scrollIntoView({ block: "center" });
  }, [target]);
  const filtered = faqSections
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => normalize(i.question + " " + i.answer).includes(query)),
    }))
    .filter((g) => g.items.length);
  const firstCategory = filtered.find((section) => !section.general);
  return (
    <>
      <Hero
        variant="faq"
        image="/assets/faq.webp"
        title={
          <>
            <em>سوالات متداول</em> پیش از شروع همکاری
          </>
        }
        description="پاسخ پرسش‌های شما درباره انتخاب خدمت، هزینه، زمان تحویل، دسترسی‌ها و پشتیبانی."
      >
        <div className="glass">
          <input
            aria-label="جستجوی سوالات"
            type="search"
            value={search}
            onChange={(e) => {
              setTarget("");
              setSearch(e.target.value);
            }}
            placeholder="سوالت رو جستجو کن…"
            dir="rtl"
          />
        </div>
      </Hero>
      <section key={query} className="wrap faq-list">
        {!filtered.length && <p>پرسشی پیدا نشد.</p>}
        {filtered.map((g) => {
          const general = g.general;
          const content = g.items
            .slice(0, general && !query && !more ? 3 : undefined)
            .map((item, i) => (
              <details
                id={item.id}
                key={item.id}
                name={`answers-${g.title}`}
                open={target ? item.id === target : !query && i === 0}
              >
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ));
          return general ? (
            <div key={g.title}>
              <h2>{g.title}</h2>
              {content}
              {!query && (
                <>
                  <button
                    type="button"
                    aria-expanded={more}
                    className="more"
                    onClick={() => expand(!more)}
                  >
                    {more ? "نمایش کمتر" : "بیشتر بخوانید"}
                  </button>
                  <aside className="faq-help">
                    <h3>سوالی داری که جوابش اینجا نبود؟</h3>
                    <ConsultationLinks variant="faq" />
                  </aside>
                  <h2>فیلتر خدمات</h2>
                </>
              )}
            </div>
          ) : (
            <details
              className="group"
              name="faq-categories"
              key={g.title}
              // Fragment navigation can open this ancestor before hydration.
              // Keep native links functional and reconcile the category in sync().
              suppressHydrationWarning
              open={target ? g.items.some((item) => item.id === target) : g === firstCategory}
            >
              <summary>{g.title}</summary>
              {content}
            </details>
          );
        })}
      </section>
    </>
  );
}
