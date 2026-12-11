"use client";
import styles from "./faq.module.css";
import { useCallback, useEffect, useRef, useState } from "react";

export type FaqItem = { id: string; question: string; answer: string; mobileQuestion?: string };
export type FaqAccordionProps = { items: readonly FaqItem[]; idPrefix: string };

export function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const [heights, setHeights] = useState<number[]>([]);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const setBody = useCallback((index: number, body: HTMLDivElement | null) => {
    bodies.current[index] = body;
  }, []);
  useEffect(() => {
    const update = () => setHeights(bodies.current.map((body) => body?.scrollHeight ?? 0));
    const observer = new ResizeObserver(update);
    bodies.current.forEach((body) => {
      if (body?.firstElementChild) observer.observe(body.firstElementChild);
    });
    update();
    document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, [items]);
  return (
    <div className="rounded-2xl">
      {items.map((item, index) => {
        const expanded = open === index;
        const answerId = `${idPrefix}-answer-${item.id}`;
        return (
          <div key={item.id} className={styles.item} data-faq-item="">
            <button
              id={`${idPrefix}-question-${item.id}`}
              onClick={() => setOpen(expanded ? null : index)}
              aria-expanded={expanded}
              aria-controls={answerId}
              className={styles.trigger}
              type="button"
              data-faq-trigger=""
            >
              <span>
                {item.mobileQuestion ? (
                  <>
                    <span className="hidden md:inline">{item.question}</span>
                    <span className="md:hidden">{item.mobileQuestion}</span>
                  </>
                ) : (
                  item.question
                )}
              </span>
              <span
                style={{
                  transform: expanded ? "rotate(0deg)" : "rotate(180deg)",
                }}
                className={styles.icon}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6">
                  <path
                    d="M6 9l6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div
              id={answerId}
              aria-labelledby={`${idPrefix}-question-${item.id}`}
              aria-hidden={!expanded}
              data-faq-body=""
              ref={(body) => setBody(index, body)}
              style={{ maxHeight: expanded ? heights[index] : 0 }}
              className={styles.body}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
