import { PageHero, HeroAction } from "@/components/website/page-hero";

export function ServicesHero() {
  return (
    <PageHero
      headingId="services-title"
      imageOverlay="none"
      desktopImage="/assets/services-page/hero-desktop.webp"
      mobileImage="/assets/services-page/hero-mobile.webp"
      title={
        <>
          چه <span className="text-[#F8D838]">کارهایی</span> انجام می‌دهیم؟
        </>
      }
      description="خدماتی که با شناخت نیاز شما شروع می‌شود و با نتیجه ادامه پیدا می‌کند"
    >
      <HeroAction href="#service-selection">شروع همکاری با هویدا</HeroAction>
    </PageHero>
  );
}
