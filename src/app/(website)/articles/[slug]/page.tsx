import { ArticleContents } from "@/components/website/article-contents";
import { Articles } from "@/components/website/articles";
import { Fragment } from "react";
import { Hero } from "@/components/website/hero";
import articles from "@/content/articles.json";
import { notFound } from "next/navigation";
import Link from "next/link";
const headings: Record<string, { highlight: string; breakAfter?: string }> = {
  software: { highlight: "نرم‌افزار آماده", breakAfter: "؛" },
  website: { highlight: "۱۴۰۵", breakAfter: "؛" },
  erp: { highlight: "ERP، CRM و MIS", breakAfter: "چیست" },
  panel: { highlight: "پنل داخلی" },
  network: { highlight: "یک شعبه", breakAfter: "،" },
  automation: { highlight: "ثبت تکراری", breakAfter: "تکراری" },
};
function StoryTitle({ title, slug }: { title: string; slug: string }) {
  const format = headings[slug];
  if (!format || !title.includes(format.highlight)) return title;
  const { highlight, breakAfter } = format;
  const start = title.indexOf(highlight);
  const end =
    breakAfter && title.includes(breakAfter)
      ? title.indexOf(breakAfter) + breakAfter.length
      : title.length;
  return (
    <>
      <span className="line-end">
        {title.slice(0, start)}
        <em>{highlight}</em>
        {title.slice(start + highlight.length, end)}
      </span>
      {title.slice(end)}
    </>
  );
}
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: articles.find((a) => a.slug === slug)?.title };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  return (
    <>
      <Hero
        variant="story"
        image={a.hero}
        title={<StoryTitle title={a.title} slug={slug} />}
        subtitle={
          <>
            مقالات هویدا <em>· {a.category}</em>
          </>
        }
        description={a.time}
      />
      <article className="wrap reading">
        <ArticleContents key={a.slug} titles={a.sections.map((part) => part.title)} />
        <div>
          <p>{a.intro}</p>
          {a.sections.map((part, index) => (
            <Fragment key={part.title}>
              <h2 id={"part-" + index}>{part.title}</h2>
              {part.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {index === 1 && (
                <div className="story-example">
                  <h3>{a.example.title}</h3>
                  <p>{a.example.text}</p>
                </div>
              )}
            </Fragment>
          ))}
          <Link href="/contact" className="button">
            {a.cta}
          </Link>
        </div>
      </article>
      <Articles variant="related" slug={slug} />
    </>
  );
}
