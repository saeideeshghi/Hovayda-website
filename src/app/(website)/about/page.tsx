import { Hero, Consult } from "@/components/website/hero";
import { Why, Team, Steps } from "@/components/website/about";
import about from "@/content/about.json";
import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "درباره ما" };
export default function About() {
  return (
    <>
      <Hero
        variant="about"
        image="/assets/about.webp"
        title={
          <>
            <em>هویدا</em> رو بیشتر بشناسید!
          </>
        }
        description="هویدا یک تیم فنی برای طراحی و توسعه نرم‌افزار، سخت‌افزار و شبکه است. از شناخت شیوه کار شما تا ساخت، اتصال و راه‌اندازی راهکار، تخصص‌های لازم را متناسب با پروژه هماهنگ می‌کنیم."
        subtitle="بچه‌های تیم ما"
      >
        <Consult />
      </Hero>
      <Why />
      <Team />
      <section className="wrap grid two example">
        <div>
          <h2>از یک میز تا چند صورت‌حساب</h2>
          <p>{about.example}</p>
          <Link className="more" href="/portfolio/bakara">
            جزئیات پروژه‌ی باکارا
          </Link>
        </div>
        <Image
          className="photo"
          width={600}
          height={350}
          alt=""
          src="/assets/bakara-detail.webp"
          unoptimized
        />
      </section>
      <Steps />
    </>
  );
}
