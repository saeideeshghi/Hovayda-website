import { Consult, Hero } from "@/components/website/hero";
import { Questions } from "@/components/website/questions";
import { Steps } from "@/components/website/about";
import listings from "@/content/listings.json";
import { ConsultationLinks } from "@/components/website/consultation-links";
import Selection from "@/features/services/selection";
export const metadata = { title: "خدمات" };
export default function Services() {
  return (
    <>
      <Hero
        variant="services"
        image="/assets/services.webp"
        title="نرم‌افزار و زیرساخت، متناسب با کار شما"
        description="از ساخت وب‌سایت و ابزارهای اختصاصی تا اتصال سامانه‌ها و راه‌اندازی تجهیزات و شبکه؛ نقطه شروع، نیاز واقعی کسب‌وکار شماست."
      >
        <Consult />
      </Hero>
      <Selection />
      <Steps />
      <aside className="consult-strip">
        <div className="wrap">
          <p>{listings.services}</p>
          <div>
            <h3>
              با <span>هویدا</span> در تماس باشید
            </h3>
            <ConsultationLinks />
          </div>
        </div>
      </aside>
      <Questions page="services" />
    </>
  );
}
