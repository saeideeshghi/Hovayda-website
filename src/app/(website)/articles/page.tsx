import { Articles } from "@/components/website/articles";
import { Hero, Consult } from "@/components/website/hero";
export const metadata = { title: "مقالات" };
export default function Blog() {
  return (
    <>
      <Hero
        image="/assets/articles.webp"
        title={<em>مقالات</em>}
        subtitle="هویدا، تیم نرم‌افزار و زیرساخت"
        description="راهنمای انتخاب نرم‌افزار، طراحی سایت و حل مشکل‌های روزمره‌ی شبکه با مثال‌هایی از محیط کار"
      >
        <Consult home />
      </Hero>
      <Articles variant="index" />
    </>
  );
}
