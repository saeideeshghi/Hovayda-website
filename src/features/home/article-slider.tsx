"use client";
import { Children, type ReactNode } from "react";
import { useCarousel } from "./use-carousel";
export default function ArticleSlider({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);
  const { index: start, move, gestures } = useCarousel(cards.length);
  if (!cards.length) return null;
  return (
    <div className="slider" {...gestures}>
      <button aria-label="مقاله قبلی" onClick={() => move(-1)}>
        ‹
      </button>
      <div className="grid" aria-live="polite">
        {[0, 1, 2].slice(0, cards.length).map((n) => cards[(start + n) % cards.length])}
      </div>
      <button aria-label="مقاله بعدی" onClick={() => move(1)}>
        ›
      </button>
    </div>
  );
}
