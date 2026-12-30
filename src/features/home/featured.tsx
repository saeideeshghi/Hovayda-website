"use client";
import Image from "next/image";
import { ProjectAction } from "@/components/website/project-action";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FeaturedProject } from "@/content/portfolio";
import { useCarousel } from "./use-carousel";
import styles from "./home.module.css";

const rotationDelay = 6000;

export function Featured({ projects }: { projects: readonly FeaturedProject[] }) {
  const { index: active, select, move, touching, gestures } = useCarousel(projects.length);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(motion.matches);
    syncMotion();
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      syncVisibility();
    });
    if (section.current) observer.observe(section.current);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || hovered || touching || projects.length < 2) return;
    const timer = window.setTimeout(() => move(1), rotationDelay);
    return () => window.clearTimeout(timer);
  }, [active, visible, paused, hovered, touching, move, projects.length]);

  const p = projects[active];
  if (!p) return null;
  return (
    <section
      ref={section}
      {...gestures}
      className={styles.featured}
      aria-labelledby="featured-title"
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
    >
      <Image
        className={p.slug === "dorehami" ? undefined : styles.projectPhoto}
        key={p.slug}
        alt=""
        src={p.image}
        fill
        unoptimized
      />
      <div>
        <h3 id="featured-title">پروژه های شاخص</h3>
        <div className={styles.slides} aria-live={paused ? "polite" : "off"}>
          {projects.map((item, i) => (
            <div key={item.slug} aria-hidden={i !== active}>
              <h2>
                {item.slug !== "dorehami" ? (
                  item.title
                ) : (
                  <>
                    بازی تعاملی <em>دورهمی</em>
                  </>
                )}
              </h2>
              <p>{item.intro}</p>
              <em>• مسئول پروژه‌: {item.author}</em>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <ProjectAction slug={p.slug} featured />
          <Link href={"/portfolio/" + p.slug}>مطالعه جزئیات پروژه</Link>
        </div>
        <div className={styles.controls}>
          {projects.map((item, i) => (
            <button
              key={item.slug}
              aria-label={item.title}
              aria-pressed={i === active}
              onClick={() => select(i)}
            />
          ))}
          <button
            aria-label={paused ? "شروع پخش خودکار" : "توقف پخش خودکار"}
            onClick={() => setPaused(!paused)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M3 1L15 8L3 15Z" : "M3 2H7V14H3ZM9 2H13V14H9Z"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
