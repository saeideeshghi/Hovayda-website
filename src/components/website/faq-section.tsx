import Link from "next/link";
import { FaqHeading } from "./faq-heading";
import { FaqAccordion, type FaqItem } from "./faq-accordion";

export type FaqSectionProps = { items: readonly FaqItem[]; headingId: string; moreHref?: string };
export function FaqSection({ items, headingId, moreHref = "/faq" }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="relative z-10 bg-slate-50 text-slate-900 py-6 pb-10"
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-center justify-between">
          <FaqHeading id={headingId}>سوالات متداول</FaqHeading>
          {moreHref ? (
            <Link
              href={moreHref}
              data-section-more=""
              className="flex cursor-pointer items-center gap-2 text-xs text-black/50 transition-colors hover:text-[#FFE04C] md:text-sm"
            >
              <span>بیشتر بخوانید</span>
              <span className="inline-block text-lg leading-none">›</span>
            </Link>
          ) : (
            <button
              type="button"
              disabled
              title="صفحهٔ سوالات متداول هنوز آماده نیست"
              data-section-more=""
              className="flex items-center gap-2 text-xs text-black/50 transition-colors hover:text-[#FFE04C] md:text-sm"
            >
              <span>بیشتر بخوانید</span>
              <span className="inline-block text-lg leading-none">›</span>
            </button>
          )}
        </div>
        <FaqAccordion items={items} idPrefix={headingId} />
      </div>
    </section>
  );
}
