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
export function Expertise() {
  return (
    <section className="relative z-10 bg-[#F9FAFB] text-slate-900 py-16" id="expertise">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-ui text-[#373733] text-2xl font-bold md:text-3xl">
            {" حوزه‌های تخصصی هویدا "}
          </h2>
          <button
            data-section-more=""
            className="flex items-center gap-2 text-xs text-black/50 transition-colors hover:text-[#FFE04C] md:text-sm"
            type="button"
          >
            <span className="cursor-pointer">{"بیشتر ببینید"}</span>
            <span className="inline-block cursor-pointer text-lg leading-none">{" › "}</span>
          </button>
        </div>
        <div className="grid gap-6 grid-cols-1 min-[675px]:grid-cols-2 min-[1020px]:grid-cols-4">
          <article
            data-border-decoration=""
            className="group relative overflow-hidden rounded-[16px] border border-[#D3D3D3] bg-white text-[#191818] shadow-[0_0_30px_rgba(0,0,0,0.04)] transition-transform duration-300 ease-out"
          >
            <div className="pointer-events-none absolute inset-0 z-0 rounded-[16px] bg-[#363535]/80 opacity-0 group-hover:opacity-100 backdrop-blur-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300"></div>
            <div className="relative z-30 flex h-full flex-row-reverse min-[1020px]:flex-col items-stretch px-4 py-4 md:px-5 md:py-5 min-[1020px]:px-6 min-[1020px]:py-7 min-h-[150px] md:min-h-[180px] min-[1020px]:min-h-[260px]">
              <div className="flex-shrink-0 w-[40%] min-[1020px]:w-full max-[675px]:w-1/2 flex flex-col items-center justify-center text-right min-[1020px]:text-center gap-2">
                <img
                  src="/approved-home/headphone icon.svg"
                  alt="پشتیبانی ۲۴ ساعته"
                  className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] min-[1020px]:w-[88px] min-[1020px]:h-[88px] object-contain"
                />
                <h3 className="font-ui font-bold text-[13px] md:text-[14px] min-[1020px]:text-[15px] text-[#191818] group-hover:text-white transition-colors duration-300">
                  {" پشتیبانی ۲۴ ساعته "}
                </h3>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-2 pr-3 min-[1020px]:pr-0 min-[1020px]:mt-4 text-right min-[1020px]:text-center max-[675px]:w-1/2 max-[675px]:pr-0 max-[675px]:mx-auto max-[675px]:items-center max-[675px]:text-center">
                <p className="font-display text-[11px] md:text-[13px] leading-relaxed text-slate-700 group-hover:text-slate-100 transition-colors duration-300 mb-1 min-[1020px]:mb-2">
                  {
                    " وقتی سؤال یا مشکلی داری، تیم پشتیبانی ما ۲۴ ساعته کنار توست؛ از تنظیم کمپین تا تحلیل نتایج، قدم‌به‌قدم همراهت هستیم تا تنها نمانی. "
                  }
                </p>
                <button
                  className="mt-1 min-[1020px]:mt-2 inline-flex items-center justify-center gap-3 text-[11px] md:text-xs font-ui font-medium text-[#155D57] group-hover:text-[#FFE04C] cursor-pointer transition-colors duration-300"
                  type="button"
                >
                  <span className="hidden sm:inline-block h-px w-8 bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                  <span>{"بیشتر بدانید"}</span>
                  <span className="hidden sm:inline-block h-px w-8 bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                </button>
              </div>
            </div>
          </article>
          <article className="group relative overflow-hidden rounded-[16px] border border-[#D3D3D3] bg-[#363535] text-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out min-[1020px]:bg-white min-[1020px]:text-[#191818] min-[1020px]:shadow-[0_0_30px_rgba(0,0,0,0.04)]">
            <div className="pointer-events-none absolute inset-0 z-0 rounded-[16px] bg-[#363535]/85 opacity-0 group-hover:opacity-100 backdrop-blur-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300"></div>
            <div className="relative z-30 flex h-full flex-row-reverse min-[1020px]:flex-col items-stretch px-4 py-4 md:px-5 md:py-5 min-[1020px]:px-6 min-[1020px]:py-7 min-h-[150px] md:min-h-[180px] min-[1020px]:min-h-[260px]">
              <div className="flex-shrink-0 w-[40%] min-[1020px]:w-full max-[675px]:w-1/2 flex flex-col items-center justify-center text-right min-[1020px]:text-center gap-2">
                <img
                  src="/approved-home/google icon.svg"
                  alt="صدر نتایج گوگل"
                  className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] min-[1020px]:w-[88px] min-[1020px]:h-[88px] object-contain"
                />
                <h3 className="font-ui font-bold text-[13px] md:text-[14px] min-[1020px]:text-[15px] text-slate-50 min-[1020px]:text-[#191818] group-hover:text-white transition-colors duration-300">
                  {" صدر نتایج گوگل "}
                </h3>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-2 pr-3 min-[1020px]:pr-0 min-[1020px]:mt-4 text-right min-[1020px]:text-center max-[675px]:w-1/2 max-[675px]:pr-0 max-[675px]:mx-auto max-[675px]:items-center max-[675px]:text-center">
                <p className="font-display text-[11px] md:text-[13px] leading-relaxed text-slate-100 min-[1020px]:text-slate-700 group-hover:text-slate-100 transition-colors duration-300 mb-1 min-[1020px]:mb-2">
                  {
                    " با سئوی هوشمند، لندینگ دقیق و رصد مداوم داده‌ها کمک می‌کنیم در سرچ‌های مهم، برندت بالاتر دیده شود و کلیک‌های باکیفیت بگیری. "
                  }
                </p>
                <button
                  className="mt-1 min-[1020px]:mt-2 inline-flex items-center justify-center gap-3 text-[11px] md:text-xs font-ui font-medium text-[#FFE04C] min-[1020px]:text-[#155D57] group-hover:text-[#FFE04C] cursor-pointer transition-colors duration-300"
                  type="button"
                >
                  <span className="hidden sm:inline-block h-px w-8 bg-[#FFE04C]/60 min-[1020px]:bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                  <span>{"بیشتر بدانید"}</span>
                  <span className="hidden sm:inline-block h-px w-8 bg-[#FFE04C]/60 min-[1020px]:bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                </button>
              </div>
            </div>
          </article>
          <article
            data-border-decoration=""
            className="group relative overflow-hidden rounded-[16px] border border-[#D3D3D3] bg-white text-[#191818] shadow-[0_0_30px_rgba(0,0,0,0.04)] transition-transform duration-300 ease-out"
          >
            <div className="pointer-events-none absolute inset-0 z-0 rounded-[16px] bg-[#363535]/80 opacity-0 group-hover:opacity-100 backdrop-blur-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300"></div>
            <div className="relative z-30 flex h-full flex-row-reverse min-[1020px]:flex-col items-stretch px-4 py-4 md:px-5 md:py-5 min-[1020px]:px-6 min-[1020px]:py-7 min-h-[150px] md:min-h-[180px] min-[1020px]:min-h-[260px]">
              <div className="flex-shrink-0 w-[40%] min-[1020px]:w-full max-[675px]:w-1/2 flex flex-col items-center justify-center text-right min-[1020px]:text-center gap-2">
                <img
                  src="/approved-home/icons8_google_meet 2.svg"
                  alt="تولید محتوای اثرگذار"
                  className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] min-[1020px]:w-[88px] min-[1020px]:h-[88px] object-contain"
                />
                <h3 className="font-ui font-bold text-[13px] md:text-[14px] min-[1020px]:text-[15px] text-[#191818] group-hover:text-white transition-colors duration-300">
                  {" تولید محتوای اثرگذار "}
                </h3>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-2 pr-3 min-[1020px]:pr-0 min-[1020px]:mt-4 text-right min-[1020px]:text-center max-[675px]:w-1/2 max-[675px]:pr-0 max-[675px]:mx-auto max-[675px]:items-center max-[675px]:text-center">
                <p className="font-display text-[11px] md:text-[13px] leading-relaxed text-slate-700 group-hover:text-slate-100 transition-colors duration-300 mb-1 min-[1020px]:mb-2">
                  {
                    " محتوایی می‌سازیم که فقط تقویم را پر نکند؛ شخصیت برندت را نشان بدهد و مخاطب را به اقدام واقعی نزدیک کند. "
                  }
                </p>
                <button
                  className="mt-1 min-[1020px]:mt-2 inline-flex items-center justify-center gap-3 text-[11px] md:text-xs font-ui font-medium text-[#155D57] group-hover:text-[#FFE04C] cursor-pointer transition-colors duration-300"
                  type="button"
                >
                  <span className="hidden sm:inline-block h-px w-8 bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                  <span>{"بیشتر بدانید"}</span>
                  <span className="hidden sm:inline-block h-px w-8 bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                </button>
              </div>
            </div>
          </article>
          <article className="group relative overflow-hidden rounded-[16px] border border-[#D3D3D3] bg-[#363535] text-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out min-[1020px]:bg-white min-[1020px]:text-[#191818] min-[1020px]:shadow-[0_0_30px_rgba(0,0,0,0.04)]">
            <div className="pointer-events-none absolute inset-0 z-0 rounded-[16px] bg-[#363535]/85 opacity-0 group-hover:opacity-100 backdrop-blur-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300"></div>
            <div className="relative z-30 flex h-full flex-row-reverse min-[1020px]:flex-col items-stretch px-4 py-4 md:px-5 md:py-5 min-[1020px]:px-6 min-[1020px]:py-7 min-h-[150px] md:min-h-[180px] min-[1020px]:min-h-[260px]">
              <div className="flex-shrink-0 w-[40%] min-[1020px]:w-full max-[675px]:w-1/2 flex flex-col items-center justify-center text-right min-[1020px]:text-center gap-2">
                <img
                  src="/approved-home/Vector.svg"
                  alt="مسیر رشد برند شما"
                  className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] min-[1020px]:w-[88px] min-[1020px]:h-[88px] object-contain"
                />
                <h3 className="font-ui font-bold text-[13px] md:text-[14px] min-[1020px]:text-[15px] text-slate-50 min-[1020px]:text-[#191818] group-hover:text-white transition-colors duration-300">
                  {" مسیر رشد برند شما "}
                </h3>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-2 pr-3 min-[1020px]:pr-0 min-[1020px]:mt-4 text-right min-[1020px]:text-center max-[675px]:w-1/2 max-[675px]:pr-0 max-[675px]:mx-auto max-[675px]:items-center max-[675px]:text-center">
                <p className="font-display text-[11px] md:text-[13px] leading-relaxed text-slate-100 min-[1020px]:text-slate-700 group-hover:text-slate-100 transition-colors duration-300 mb-1 min-[1020px]:mb-2">
                  {
                    " از شناخت بازار و پرسونای مخاطب تا طراحی قیف فروش، مسیری می‌چینیم که هر قدمش قابل اندازه‌گیری و بهینه‌سازی باشد. "
                  }
                </p>
                <button
                  className="mt-1 min-[1020px]:mt-2 inline-flex items-center justify-center gap-3 text-[11px] md:text-xs font-ui font-medium text-[#FFE04C] min-[1020px]:text-[#155D57] group-hover:text-[#FFE04C] cursor-pointer transition-colors duration-300"
                  type="button"
                >
                  <span className="hidden sm:inline-block h-px w-8 bg-[#FFE04C]/60 min-[1020px]:bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                  <span>{"بیشتر بدانید"}</span>
                  <span className="hidden sm:inline-block h-px w-8 bg-[#FFE04C]/60 min-[1020px]:bg-[#155D57]/25 group-hover:bg-[#FFE04C]/60"></span>
                </button>
              </div>
            </div>
          </article>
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
              <span className="text-xl leading-none pt-1">{" ← "}</span>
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
