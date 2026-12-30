import Link from "next/link";
import Image from "next/image";
export function Hero({
  image,
  title,
  subtitle,
  description,
  children,
  variant = "",
}: {
  image: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
  variant?:
    | "home"
    | "story"
    | "contact"
    | "about"
    | "faq"
    | "services"
    | "portfolio"
    | `case-${string}`
    | "";
}) {
  return (
    <section className={"hero " + variant}>
      <Image src={image} alt="" fill preload unoptimized className="back" />
      <div className="intro wrap">
        {subtitle && <div className="script">{subtitle}</div>}
        <h1>{variant === "story" ? title : <span>{title}</span>}</h1>
        {description && <p>{description}</p>}
        {variant !== "story" && (
          <Link className="button" href={variant === "contact" ? "#consult" : "/contact"}>
            درخواست مشاوره
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
export function Consult({ home = false }: { home?: boolean }) {
  return (
    <div className="glass">
      <Link href="/contact" className="consult-action">
        <i className="call-icon" aria-hidden="true" />
        {home ? "درباره پروژه‌ات بگو!" : "شروع همکاری با هویدا"}
      </Link>
    </div>
  );
}
