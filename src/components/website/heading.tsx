import Link from "next/link";
export function Heading({
  title,
  href,
  label = "بیشتر بخوانید",
}: {
  title: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="row">
      <h2>{title}</h2>
      {href && <Link href={href}>{label}</Link>}
    </div>
  );
}
