import { Articles } from "@/components/website/articles";
import { Hero, Consult } from "@/components/website/hero";
import { Questions } from "@/components/website/questions";
import { Why } from "@/components/website/about";
import { Expertise } from "@/features/home/expertise";
import { Featured } from "@/features/home/featured";
import { featuredProjects } from "@/content/portfolio";
export default function Home() {
  return (
    <>
      <Hero
        image="/assets/home.webp"
        variant="home"
        title="از ساخت نرم‌افزار تا راه‌اندازی شبکه"
        subtitle={
          <>
            <em>هویدا،</em> تیم نرم‌افزار و زیرساخت
          </>
        }
        description="برای کسب‌وکارتان وب‌سایت، نرم‌افزار، اپلیکیشن و ابزارهای خودکار می‌سازیم و سخت‌افزار و شبکه را متناسب با نیازتان طراحی و اجرا می‌کنیم. از شناخت مسئله تا آزمون راهکار، با یک تیم در ارتباط هستید."
      >
        <Consult home />
      </Hero>
      <Expertise />
      <Why />
      <Featured projects={featuredProjects} />
      <Articles variant="preview" />
      <Questions />
    </>
  );
}
