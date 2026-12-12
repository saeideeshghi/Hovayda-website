/* eslint-disable @next/next/no-img-element -- Exact local artwork and sizing from the approved reference. */
import Link from "next/link";
import { PageHero, HeroAction } from "@/components/website/page-hero";
export function Hero() {
  return (
    <PageHero
      headingId="hero-title"
      desktopImage="/approved-home/hoveyda-hero-desktop.png"
      mobileImage="/approved-home/hoveyda-hero-mobile.png"
      eyebrow={
        <p className="font-signature text-[24px] sm:text-[32px] lg:text-[42px] mb-[28px] sm:mb-[36px] lg:mb-[26px]">
          <span className="text-[#F8D838]">{" هویدا،"}</span>
          {" معمارِ ظهور برند تو! "}
        </p>
      }
      title={
        <>
          دیده شدن اتفاقی نیست، <span className="text-[#F8D838]">انتخابه</span>
        </>
      }
      description="هیچ برندی تصادفی دیده نمی‌شود، همه چیز با انتخاب درست شروع می‌شود. هویدا به تو کمک می‌کند تا برندت را متمایز کنی، مسیرت را مشخص کنی و با حرفه‌ای‌ها در یک سطح دیده شوی. همین حالا اقدام کن و فرصتت برای دیده شدن را از دست نده."
    >
      <HeroAction href="/contact#contact-form">مشاوره‌ی رایگان</HeroAction>
    </PageHero>
  );
}
const expertiseCards = [
  {
    title: "پشتیبانی ۲۴ ساعته",
    image: "/approved-home/headphone icon.svg",
    description:
      "وقتی سؤال یا مشکلی داری، تیم پشتیبانی ما ۲۴ ساعته کنار توست؛ از تنظیم کمپین تا تحلیل نتایج، قدم\u200cبه\u200cقدم همراهت هستیم تا تنها نمانی.",
    decorated: true,
  },
  {
    title: "صدر نتایج گوگل",
    image: "/approved-home/google icon.svg",
    description:
      "با سئوی هوشمند، لندینگ دقیق و رصد مداوم داده\u200cها کمک می\u200cکنیم در سرچ\u200cهای مهم، برندت بالاتر دیده شود و کلیک\u200cهای باکیفیت بگیری.",
    decorated: false,
  },
  {
    title: "تولید محتوای اثرگذار",
    image: "/approved-home/icons8_google_meet 2.svg",
    description:
      "محتوایی می\u200cسازیم که فقط تقویم را پر نکند؛ شخصیت برندت را نشان بدهد و مخاطب را به اقدام واقعی نزدیک کند.",
    decorated: true,
  },
  {
    title: "مسیر رشد برند شما",
    image: "/approved-home/Vector.svg",
    description:
      "از شناخت بازار و پرسونای مخاطب تا طراحی قیف فروش، مسیری می\u200cچینیم که هر قدمش قابل اندازه\u200cگیری و بهینه\u200cسازی باشد.",
    decorated: false,
  },
];
export function Expertise() {
  return (
    <section className="relative z-10 bg-[#F9FAFB] text-slate-900 py-16" id="expertise">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-ui text-[#373733] text-2xl font-bold md:text-3xl">
            حوزه‌های تخصصی هویدا
          </h2>
          <button
            data-section-more=""
            className="flex items-center gap-2 text-xs text-black/50 transition-colors hover:text-[#FFE04C] md:text-sm"
            type="button"
          >
            بیشتر ببینید{" "}
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
        </div>
        <div className="expertise-grid">
          {expertiseCards.map((card) => (
            <article key={card.title} data-border-decoration={card.decorated ? "" : undefined}>
              <div className="expertise-content">
                <div className="expertise-heading">
                  <img src={card.image} alt="" />
                  <h3>{card.title}</h3>
                </div>
                <div className="expertise-description">
                  <p>{card.description}</p>
                  <button type="button">
                    <span />
                    بیشتر بدانید
                    <span />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function WhyHovayda() {
  return (
    <section className="relative z-10 bg-[#F9FAFB] text-slate-900 py-3" id="about">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-ui font-bold text-2xl md:text-3xl mb-4 text-[#373733]">
          {" چرا هویدا "}
        </h2>
        <div className="mb-6 flex items-center justify-center gap-3 md:gap-4">
          <span className="h-[1px] w-8 md:w-8 bg-[#259086]/30 rounded-full"></span>
          <p className="font-signature text-xl md:text-2xl text-emerald-700 whitespace-nowrap">
            {" چرا ما کیفیت رو برای تو جدی می‌گیریم "}
          </p>
          <span className="h-[1px] w-8 md:w-8 bg-[#259086]/30 rounded-full"></span>
        </div>
        <p className="text-sm md:text-[15px] leading-relaxed text-slate-700 mb-10 text-right">
          {
            " در هویدا، ما باور داریم کیفیت نباید امتیازی لوکس یا انتخابی اضافه باشه، باید حق هر برندی باشه که می‌خواد بدرخشه. ما با وسواس در جزئیات، خلاقیت در طراحی و احترام به هویت برندت، کاری می‌کنیم خروجی فقط زیبا نباشه، بلکه اثرگذار و ماندگار باشه؛ چون وقتی کیفیت به حقیقت تبدیل می‌شه، اعتماد و نتیجه هم خودش میاد. "
          }
        </p>
        <div className="flex justify-center">
          <div className="relative inline-flex items-center">
            <Link
              href="/contact#contact-form"
              className="relative z-10 inline-flex items-center gap-3 px-4.5 pr-12 py-3 rounded-2xl bg-[#259086] text-white text-sm md:text-base font-medium transition-all duration-300 hover:bg-[#FCA311] hover:shadow-lg hover:-translate-y-1"
            >
              <span className="whitespace-nowrap">{" وقتشه هویدا باشی "}</span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M21 12H3m7-7-7 7 7 7" />
              </svg>
            </Link>
            <img
              src="/approved-home/hoveyda-mascot.png"
              alt="هویدا"
              className="absolute -right-5 md:-right-8 bottom-[5px] h-16 md:h-20 w-auto translate-y-2 translate-x-1 pointer-events-none select-none z-20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
