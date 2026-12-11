"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useMediaQuery } from "@/components/website/use-media-query";
import { serviceAreas, defaultServiceArea } from "./services-content";
import styles from "./service-selection.module.css";

type Area = (typeof serviceAreas)[number];
function ServicePanel({ area, desktop }: { area: Area; desktop: boolean }) {
  return (
    <div
      id={`panel-${area.id}`}
      role={desktop ? "tabpanel" : "region"}
      aria-labelledby={`service-${area.id}`}
      className={styles.panel}
    >
      <picture className={styles.media}>
        <source media="(min-width:75rem)" srcSet="/assets/services-page/content-desktop.webp" />
        <img src="/assets/services-page/content-mobile.webp" alt="" width={388} height={243} />
      </picture>
      <div className={styles.copy}>
        <p>{!desktop && "mobileDescription" in area ? area.mobileDescription : area.description}</p>
        <Link href={`/contact?service=${area.id}#contact-form`} prefetch={false}>
          <span>درخواست مشاوره ی {area.consultation}</span>
        </Link>
      </div>
    </div>
  );
}
export function ServiceSelection() {
  const desktop = useMediaQuery("(min-width:75rem)");
  const [selected, setSelected] = useState("content");
  const controls = useRef(new Map<string, HTMLButtonElement>());
  const selectedId = desktop && selected === "" ? "content" : selected;
  const current = serviceAreas.find((area) => area.id === selectedId) ?? defaultServiceArea;
  useEffect(() => {
    function sync() {
      const hash = location.hash.slice(1);
      const id = hash === "support" ? "analysis" : hash;
      if (serviceAreas.some((area) => area.id === id)) {
        setSelected(id);
        requestAnimationFrame(() =>
          document.getElementById("service-selection")?.scrollIntoView({ block: "start" }),
        );
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function select(id: string) {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!desktop) return;
    let next = index;
    if (event.key === "ArrowDown") next = (index + 1) % serviceAreas.length;
    else if (event.key === "ArrowUp")
      next = (index + serviceAreas.length - 1) % serviceAreas.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = serviceAreas.length - 1;
    else return;
    event.preventDefault();
    const area = serviceAreas[next]!;
    select(area.id);
    controls.current.get(area.id)?.focus();
  }
  const ordered = desktop
    ? serviceAreas
    : [defaultServiceArea, ...serviceAreas.filter((area) => area.id !== "content")];
  return (
    <section
      id="service-selection"
      className={styles.section}
      aria-labelledby="service-selection-title"
    >
      <h2 id="service-selection-title">حوزه های تخصص ما</h2>
      {desktop ? (
        <div className={styles.desktopLayout}>
          <div
            role="tablist"
            aria-label="حوزه تخصص"
            aria-orientation="vertical"
            className={styles.tabs}
          >
            {serviceAreas.map((area, index) => (
              <button
                key={area.id}
                id={`service-${area.id}`}
                ref={(node) => {
                  if (node) controls.current.set(area.id, node);
                  else controls.current.delete(area.id);
                }}
                type="button"
                role="tab"
                aria-selected={selectedId === area.id}
                aria-controls={`panel-${area.id}`}
                tabIndex={selectedId === area.id ? 0 : -1}
                onClick={() => select(area.id)}
                onKeyDown={(event) => navigate(event, index)}
              >
                {area.title}
              </button>
            ))}
          </div>
          <ServicePanel key={current.id} area={current} desktop />
        </div>
      ) : (
        <div className={styles.accordion}>
          {ordered.map((area) => (
            <div
              key={area.id}
              className={styles.option}
              data-active={selectedId === area.id}
              id={area.id}
            >
              <h3>
                <button
                  id={`service-${area.id}`}
                  type="button"
                  aria-expanded={selectedId === area.id}
                  aria-controls={`panel-${area.id}`}
                  onClick={() => select(selectedId === area.id ? "" : area.id)}
                >
                  {area.title}
                  <Image
                    src={`/assets/services-page/double-chevron${selectedId === area.id ? "-light" : ""}.svg`}
                    alt=""
                    width={35}
                    height={35}
                  />
                </button>
              </h3>
              {selectedId === area.id && <ServicePanel area={area} desktop={false} />}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
