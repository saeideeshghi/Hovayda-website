"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { ArticlesMarkup } from "./articles-markup";
export type ArticlesProps = {
  nextRef: RefObject<HTMLButtonElement | null>;
  prevRef: RefObject<HTMLButtonElement | null>;
  reducedMotion: boolean;
  connectNavigation: (swiper: SwiperInstance) => void;
};
export function Articles() {
  const nextRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const instance = useRef<SwiperInstance | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (reducedMotion) instance.current?.autoplay.stop();
    else instance.current?.autoplay.start();
  }, [reducedMotion]);
  function connectNavigation(swiper: SwiperInstance) {
    instance.current = swiper;
    if (typeof swiper.params.navigation === "object") {
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.params.navigation.prevEl = prevRef.current;
    }
  }
  return <ArticlesMarkup {...{ nextRef, prevRef, reducedMotion, connectNavigation }} />;
}
