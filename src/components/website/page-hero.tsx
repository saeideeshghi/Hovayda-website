/* eslint-disable @next/next/no-img-element -- Art-directed local backgrounds preserve the approved crops. */
import Link from "next/link";
import type { ReactNode } from "react";

export type PageHeroProps = {
  title: ReactNode;
  description: ReactNode;
  desktopImage: string;
  mobileImage: string;
  headingId: string;
  imageOverlay?: "dim" | "none";
  eyebrow?: ReactNode;
  children?: ReactNode;
};

export function PageHero({
  title,
  description,
  desktopImage,
  mobileImage,
  headingId,
  imageOverlay = "dim",
  eyebrow,
  children,
}: PageHeroProps) {
  return (
    <section
      id="hero-section"
      aria-labelledby={headingId}
      className="relative flex flex-col min-h-screen pt-16 md:pt-20"
    >
      <div className="absolute inset-0 -z-10">
        <picture>
          <source media="(min-width:768px)" srcSet={desktopImage} />
          <img
            src={mobileImage}
            alt=""
            className="block h-full w-full object-cover"
            fetchPriority="high"
          />
        </picture>
        <div
          className={`absolute inset-0 ${imageOverlay === "dim" ? "bg-black/30" : "bg-transparent"}`}
        />
      </div>
      <div className="relative z-10 flex flex-1 items-center justify-center px-6 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
          {eyebrow}
          <div className="mb-[24px] sm:mb-[30px] lg:mb-[36px] flex items-center justify-center gap-3">
            <span className="hidden sm:inline-flex h-[3px] w-[44px] rounded-full bg-[#FFE04C]/20" />
            <h1 id={headingId} className="site-hero-title leading-tight font-extrabold">
              {title}
            </h1>
            <span className="hidden sm:inline-flex h-[3px] w-[44px] rounded-full bg-[#FFE04C]/20" />
          </div>
          <p className="site-hero-description leading-relaxed max-w-8xl text-[#d5d5d5] font-ui">
            {description}
          </p>
        </div>
      </div>
      {children && <div className="relative z-10 px-0 pb-0">{children}</div>}
    </section>
  );
}

export function HeroAction({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="flex w-full items-center justify-center min-h-[90px] sm:min-h-[100px] md:min-h-[120px] bg-[#363535]/50 backdrop-blur-[10px]">
      <div className="flex items-center gap-3 md:gap-3">
        <Link
          href={href}
          className="inline-flex items-center justify-center px-[0px] text-[18px] sm:text-[24px] lg:text-[32px] font-semibold text-white transition-colors duration-200 hover:text-[#259086]"
        >
          {children}
        </Link>
        <img src="/approved-home/phone.svg" alt="مشاوره" className="h-7 w-7 md:h-10 md:w-10" />
      </div>
    </div>
  );
}
