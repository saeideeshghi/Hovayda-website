import type { Metadata } from "next";
import { FaqSection } from "@/components/website/faq-section";
import { ServicesHero } from "@/features/services/services-hero";
import { ServiceSelection } from "@/features/services/service-selection";
import { ServicesProcess, ServicesConsultation } from "@/features/services/services-process";
import { servicesQuestions } from "@/features/services/services-content";

export const metadata: Metadata = {
  title: "خدمات",
  description:
    "حوزه‌های تخصص هویدا؛ از رشد برند و تولید محتوا تا تبلیغات، سئو و بهبود عملکرد وبسایت. با فرایند همکاری و مسیر مشاوره آشنا شوید.",
};
export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceSelection />
      <ServicesProcess />
      <ServicesConsultation />
      <FaqSection items={servicesQuestions} headingId="services-faq-title" />
    </>
  );
}
