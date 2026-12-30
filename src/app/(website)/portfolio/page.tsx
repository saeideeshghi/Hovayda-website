import { Hero, Consult } from "@/components/website/hero";
import { Team } from "@/components/website/about";
import listings from "@/content/listings.json";
import { galleryProjects } from "@/content/portfolio";
import Gallery from "@/features/portfolio/gallery";
export const metadata = { title: "نمونه کارها" };
export default function Portfolio() {
  return (
    <>
      <Hero
        variant="portfolio"
        image="/assets/portfolio.webp"
        title={
          <>
            نمونه کارهای تیم <em>هویدا</em>
          </>
        }
        description={listings.portfolio}
        subtitle="از ایده تا اجرا!"
      >
        <Consult />
      </Hero>
      <Gallery projects={galleryProjects}>
        <Team compact />
      </Gallery>
    </>
  );
}
