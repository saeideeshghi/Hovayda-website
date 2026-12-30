import { Hero, Consult } from "@/components/website/hero";
import { findProject, projectParams } from "@/content/portfolio";
import { notFound } from "next/navigation";
import { ProjectAction } from "@/components/website/project-action";
import Image from "next/image";
export function generateStaticParams() {
  return projectParams;
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: findProject(slug)?.title };
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) notFound();
  return (
    <>
      <Hero
        variant={`case-${slug}`}
        image={p.hero}
        title={p.title}
        subtitle={
          <>
            جزئیات <em>پروژه</em> {p.about.replace(/^دربارهٔ? /, "")}
          </>
        }
        description={
          slug === "dorehami"
            ? "تلویزیون، میز بازی مشترک است و هر بازیکن کارت‌های خودش را روی گوشی می‌بیند."
            : p.intro
        }
      >
        <Consult />
      </Hero>
      <article className="wrap project">
        <div className="grid two">
          <div>
            <h2>{p.about}</h2>
            <p>{p.text}</p>
            <ProjectAction slug={slug} />
          </div>
          <Image
            className="photo"
            src={p.cover}
            alt={p.title}
            width={600}
            height={320}
            unoptimized
          />
        </div>
        <div className="grid two">
          <div>
            <h2>چالش پروژه</h2>
            <p>{p.challenge}</p>
          </div>
          <div>
            <h2>{p.solution}</h2>
            <p>{p.answer}</p>
          </div>
        </div>
        <h2>{p.caption}</h2>
        <div className="grid">
          {p.images.map((img) => (
            <div key={img.src}>
              <Image className="photo" src={img.src} alt="" width={400} height={240} unoptimized />
              <h3>{img.title}</h3>
              {img.text}
            </div>
          ))}
        </div>
        <div className="grid two">
          <div>
            <h2>{p.heading}</h2>
            <p>{p.example}</p>
            <div className="credit">
              {p.author === "آرش محمودی" && (
                <Image
                  className="portrait"
                  src="/assets/member-15.webp"
                  alt=""
                  width={92}
                  height={92}
                  unoptimized
                />
              )}
              <div>
                <b>{p.role}</b>
                <span>{p.author}</span>
              </div>
              <div>
                <b>{slug === "bakara" ? "نوع پروژه" : "بستر اجرا"}</b>
                <span>{p.platform}</span>
              </div>
            </div>
          </div>
          <Image className="photo" src={p.detail} alt="" width={600} height={320} unoptimized />
        </div>
      </article>
    </>
  );
}
