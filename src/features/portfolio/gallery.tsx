"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import type { GalleryProject } from "@/content/portfolio";
import { categories, categoryFromParam, type Category } from "./categories";
import styles from "./gallery.module.css";

type Props = { children: ReactNode; projects: readonly GalleryProject[] };

export default function Gallery(props: Props) {
  return (
    <Suspense fallback={<GalleryView {...props} category="all" />}>
      <FilteredGallery {...props} />
    </Suspense>
  );
}

function FilteredGallery(props: Props) {
  const params = useSearchParams();
  return <GalleryView {...props} category={categoryFromParam(params.get("category"))} />;
}

function GalleryView({ children, projects, category }: Props & { category: Category }) {
  function select(next: Category) {
    if (next === category) return;
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.pushState(null, "", url);
  }

  const visible =
    category === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(category));
  return (
    <>
      <div className={"wrap " + styles.filters} role="group" aria-label="فیلتر نمونه کارها">
        {categories.map(({ id, title }) => (
          <button key={id} aria-pressed={id === category} onClick={() => select(id)}>
            <Image
              alt=""
              width={68}
              height={68}
              unoptimized
              src={"/assets/filter-" + id + ".webp"}
            />
            {title}
          </button>
        ))}
      </div>
      {children}
      <section className="wrap">
        <h2>نمونه کارها</h2>
        <div className={"grid gallery " + styles.gallery} aria-live="polite">
          {visible.map((p) => (
            <Link key={p.slug} href={"/portfolio/" + p.slug}>
              <div className="picture">
                <Image
                  className={p.slug === "virock" ? styles.phoneDetail : undefined}
                  width={420}
                  height={300}
                  unoptimized
                  src={p.thumb}
                  alt=""
                />
                <span aria-hidden="true">{p.title}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <small>
                • {p.author}، {p.role}
              </small>
              <span>مطالعه جزئیات پروژه</span>
            </Link>
          ))}
        </div>
        {visible.length < projects.length && (
          <button className={styles.more} onClick={() => select("all")}>
            نمایش نمونه‌های بیشتر
          </button>
        )}
      </section>
    </>
  );
}
