import articles from "@/content/articles.json";
import listings from "@/content/listings.json";
import Image from "next/image";
import Link from "next/link";
import ArticleSlider from "@/features/home/article-slider";
import { Heading } from "./heading";

const summaries: Record<string, string> = listings.summaries;
const related: Record<string, string[]> = listings.related;
const shortTitles: Record<string, string> = listings.shortTitles;
const bySlug = new Map(articles.map((item) => [item.slug, item]));

type Props = { variant: "index" | "preview" } | { variant: "related"; slug: string };

function relatedArticles(slug: string) {
  return (related[slug] ?? []).map((key) => {
    const article = bySlug.get(key);
    if (!article) throw new Error("Missing related article: " + key);
    return article;
  });
}

const headings = {
  index: { title: "همه‌ی مقاله‌ها" },
  preview: { title: "مقالات", href: "/articles" },
  related: { title: "مطالب مرتبط", href: "/articles", label: "همه‌ی مقاله‌ها" },
};

export function Articles(props: Props) {
  const { variant } = props;
  const selected = variant === "related" ? relatedArticles(props.slug) : articles;
  if (!selected.length) return null;
  const cards = selected.map((a) => (
    <Link key={a.slug} href={"/articles/" + a.slug}>
      <div className="picture">
        <Image src={a.cover} unoptimized alt="" width={420} height={320} />
        <span aria-hidden="true">{variant === "related" ? a.title : a.category}</span>
      </div>
      {variant === "index" && (
        <small>
          <b>{a.category}</b> · {a.time}
        </small>
      )}
      <h3>{variant === "related" ? (shortTitles[a.slug] ?? a.title) : a.title}</h3>
      {variant === "related" && <small>{a.time}</small>}
      {variant === "index" && <p>{summaries[a.slug]}</p>}
    </Link>
  ));
  return (
    <section className={"wrap articles " + variant}>
      <Heading {...headings[variant]} />
      {variant === "preview" ? (
        <ArticleSlider>{cards}</ArticleSlider>
      ) : (
        <div className="grid">{cards}</div>
      )}
    </section>
  );
}
