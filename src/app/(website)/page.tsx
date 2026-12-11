import type { Metadata } from "next";
import { Suspense } from "react";
import { Hero, Expertise, WhyHovayda } from "@/features/home/sections";
import { Articles } from "@/features/home/articles";
import { FaqSection } from "@/components/website/faq-section";
import { homeQuestions } from "@/features/home/home-content";
import "swiper/css";
import "@/features/home/home.css";

export const metadata: Metadata = {
  title: "هویدا؛ معمار ظهور برند تو",
  description:
    "تیم تبلیغاتی هویدا؛ استراتژی برند، تولید محتوا، هویت بصری و تبلیغات هدفمند برای رشد کسب‌وکار شما.",
};
export default function Home() {
  return (
    <>
      <Hero />
      <Expertise />
      <WhyHovayda />
      <Suspense fallback={<section className="articles-loading" aria-label="مقالات" />}>
        <Articles />
      </Suspense>
      <FaqSection items={homeQuestions} headingId="home-faq-title" />
    </>
  );
}
