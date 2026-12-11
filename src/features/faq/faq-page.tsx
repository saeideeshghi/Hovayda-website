"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/website/page-hero";
import { FaqAccordion } from "@/components/website/faq-accordion";
import { cooperationQuestions, faqCategories, normalizeFaqSearch } from "./faq-content";
import styles from "./faq-page.module.css";

export function FaqPageContent() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>("content");
  const [collapsedSearch, setCollapsedSearch] = useState<string[]>([]);
  const term = normalizeFaqSearch(query);
  const matches = (question: string, answer: string) =>
    normalizeFaqSearch(`${question} ${answer}`).includes(term);
  const cooperation = term
    ? cooperationQuestions.filter((item) => matches(item.question, item.answer))
    : cooperationQuestions.slice(0, showAll ? undefined : 3);
  const categories = faqCategories
    .map((category) => ({
      ...category,
      items:
        !term || normalizeFaqSearch(`${category.title} ${category.consultation}`).includes(term)
          ? category.items
          : category.items.filter((item) => matches(item.question, item.answer)),
    }))
    .filter((category) => category.items.length > 0);
  const count =
    cooperation.length + categories.reduce((total, category) => total + category.items.length, 0);
  function updateQuery(value: string) {
    setQuery(value);
    setCollapsedSearch([]);
  }
  function toggleCategory(id: string) {
    if (term)
      setCollapsedSearch((current) =>
        current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
      );
    else setActiveCategory((current) => (current === id ? null : id));
  }
  return (
    <>
      <PageHero
        headingId="faq-page-title"
        imageOverlay="none"
        desktopImage="/assets/faq/hero-desktop.webp"
        mobileImage="/assets/faq/hero-mobile.webp"
        title={
          <>
            <span className={styles.highlight}>سوالات متداول</span> پیش از شروع همکاری
          </>
        }
        description="اینجا به مهم‌ترین ابهام‌ها درباره خدمات و فرآیند کاری پاسخ داده‌ایم"
      >
        <div className={`${styles.searchStrip} bg-[#363535]/50 backdrop-blur-[10px]`}>
          <form
            className={styles.search}
            role="search"
            aria-label="جستجو در سوالات متداول"
            onSubmit={(event) => {
              event.preventDefault();
              document.getElementById("faq-results")?.scrollIntoView({
                block: "start",
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            <button type="submit" className={styles.searchSubmit} aria-label="جستجوی سوالات">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="7.5" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
            <label className="sr-only" htmlFor="faq-search">
              سوالت رو جستجو کن
            </label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="سوالت رو جستجو کن..."
              autoComplete="off"
              aria-controls="faq-results"
              maxLength={150}
            />
            {query && (
              <button
                type="button"
                className={styles.clear}
                aria-label="پاک کردن جستجو"
                onClick={() => updateQuery("")}
              >
                ×
              </button>
            )}
          </form>
        </div>
      </PageHero>
      <div id="faq-results" className={styles.results}>
        {term && (
          <p className={styles.resultCount} role="status" aria-live="polite">
            {count
              ? `${count.toLocaleString("fa-IR")} سوال مرتبط پیدا شد`
              : "سوالی با این عبارت پیدا نشد. عبارت دیگری جستجو کنید یا با ما در ارتباط باشید."}
          </p>
        )}
        {cooperation.length > 0 && (
          <section className={styles.cooperation} aria-labelledby="cooperation-faq-heading">
            <div className={styles.container}>
              <h2 id="cooperation-faq-heading" className={styles.heading}>
                نحوهٔ همکاری با هویدا
              </h2>
              <FaqAccordion
                key={`cooperation-${term}`}
                items={cooperation}
                idPrefix="cooperation-faq"
              />
              {!term && (
                <button
                  type="button"
                  className={styles.more}
                  aria-expanded={showAll}
                  onClick={() => setShowAll((value) => !value)}
                >
                  {showAll ? "کمتر بخوانید" : "بیشتر بخوانید"}
                  <Chevron expanded={showAll} />
                </button>
              )}
            </div>
          </section>
        )}
        <section className={styles.contactBand} aria-labelledby="faq-contact-title">
          <h2 id="faq-contact-title" className={styles.heading}>
            سوالی داری که جوابش اینجا نبود؟
          </h2>
          <div className={styles.contactPill}>
            <Link href="/contact#contact-form">درخواست مشاوره</Link>
            <Link href="/contact">ارتباط با ما</Link>
          </div>
        </section>
        {categories.length > 0 && (
          <section className={styles.services} aria-labelledby="service-faq-heading">
            <div className={styles.container}>
              <h2 id="service-faq-heading" className={styles.heading}>
                فیلتر خدمات
              </h2>
              <div className={styles.categoryList}>
                {categories.map((category) => {
                  const expanded = term
                    ? !collapsedSearch.includes(category.id)
                    : activeCategory === category.id;
                  return (
                    <div
                      key={category.id}
                      className={styles.category}
                      data-faq-category={category.id}
                    >
                      <h3>
                        <button
                          id={`category-${category.id}`}
                          type="button"
                          className={styles.categoryTrigger}
                          aria-expanded={expanded}
                          aria-controls={`category-panel-${category.id}`}
                          onClick={() => toggleCategory(category.id)}
                        >
                          {category.title}
                          <span className={styles.doubleChevron} aria-hidden="true">
                            <Chevron expanded={expanded} />
                            <Chevron expanded={expanded} />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={`category-panel-${category.id}`}
                        role="region"
                        aria-labelledby={`category-${category.id}`}
                        aria-hidden={!expanded}
                        inert={!expanded}
                        className={styles.categoryBody}
                      >
                        <div className={styles.categoryClip}>
                          <div className={styles.categoryContent}>
                            <FaqAccordion
                              key={`${category.id}-${term}`}
                              items={category.items}
                              idPrefix={`service-faq-${category.id}`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={styles.chevron}
      style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
