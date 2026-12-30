import Link from "next/link";

// Replace this search fallback with the verified product page when available.
const bazaarSearch = "https://cafebazaar.ir/search?q=" + encodeURIComponent("دورهمی");

export function ProjectAction({ slug, featured = false }: { slug: string; featured?: boolean }) {
  if (slug === "dorehami") {
    return (
      <a
        className="button"
        href={bazaarSearch}
        title="جست‌وجوی دورهمی در کافه‌بازار"
        target="_blank"
        rel="noopener noreferrer"
      >
        دانلود از کافه‌بازار
      </a>
    );
  }
  return featured ? (
    <Link className="button" href="/portfolio">
      همه نمونه کارها
    </Link>
  ) : (
    <Link className="button" href="/contact">
      درخواست مشاوره
    </Link>
  );
}
