"use client";
import { Fragment, useEffect, useState } from "react";
import styles from "./selection.module.css";
import services from "@/content/services.json";
import Link from "next/link";
export default function Selection() {
  const [active, set] = useState(4);
  useEffect(() => {
    function sync() {
      const i = Number(location.hash.match(/^#service-(\d+)$/)?.[1]);
      if (!location.hash) set(4);
      else if (services.some((service) => service.id === i)) {
        set(i);
        requestAnimationFrame(() =>
          document.getElementById("service-panel")?.scrollIntoView({ block: "center" }),
        );
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("reselect-section", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("reselect-section", sync);
    };
  }, []);
  return (
    <section className="wrap">
      <h2>حوزه‌های تخصص هویدا</h2>
      <div className={"selection " + styles.selection}>
        {[0, 4, 1, 2, 5, 3, 7, 6, 8].map((i) => {
          const service = services.find((item) => item.id === i);
          if (!service) return null;
          return (
            <Fragment key={i}>
              <a className={styles.option} href={"#service-" + i} aria-current={active === i}>
                {i === 8 ? "طراحی (UI/UX) وب و اپلیکیشن" : service.title}
              </a>
              {i === active && (
                <div className={"service " + styles.panel} id="service-panel" aria-live="polite">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <Link
                    className="button"
                    href={"/contact?service=" + i + "#consult"}
                    aria-label={`درخواست مشاوره برای ${service.title}`}
                  >
                    درخواست مشاوره<span> برای {i === 8 ? "طراحی رابط کاربری" : service.title}</span>
                  </Link>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
