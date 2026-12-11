/* eslint-disable @next/next/no-img-element -- Exact local artwork and sizing from the approved reference. */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, A11y } from "swiper/modules";
import type { ArticlesProps } from "./articles";
import { articles } from "./article-data";
export function ArticlesMarkup({
  nextRef,
  prevRef,
  reducedMotion,
  connectNavigation,
}: ArticlesProps) {
  return (
    <section id="articles" className="relative z-10 bg-slate-50 text-slate-900 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-ui text-[#373733] text-2xl font-bold md:text-3xl">{" مقالات "}</h2>
          <button
            data-section-more=""
            className="flex items-center gap-2 text-xs text-black/50 transition-colors hover:text-[#FFE04C] md:text-sm"
            type="button"
          >
            <span className="cursor-pointer">{"بیشتر بخوانید"}</span>
            <span className="inline-block cursor-pointer text-lg leading-none">{" › "}</span>
          </button>
        </div>
        <div className="relative mt-4" data-articles-slider="">
          <button
            ref={prevRef}
            type="button"
            data-articles-prev=""
            className="absolute right-0 top-[115px] z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-lg text-emerald-700 md:flex"
            aria-label="مقالات قبلی"
          >
            <span className="text-2xl">{"❮"}</span>
          </button>
          <button
            ref={nextRef}
            type="button"
            data-articles-next=""
            className="absolute left-0 top-[115px] z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-lg text-emerald-700 md:flex"
            aria-label="مقالات بعدی"
          >
            <span className="text-2xl">{"❯"}</span>
          </button>
          <div className="md:px-10">
            <Swiper
              modules={[Autoplay, Navigation, A11y]}
              a11y={{
                nextSlideMessage: "مقالات بعدی",
                prevSlideMessage: "مقالات قبلی",
                slideLabelMessage: "مقاله {{index}} از {{slidesLength}}",
              }}
              loop
              speed={500}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              autoplay={
                reducedMotion
                  ? false
                  : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }
              }
              navigation={{}}
              onBeforeInit={connectNavigation}
              id="articles-swiper"
              className="swiper"
            >
              {articles.map((article) => (
                <SwiperSlide key={article.image}>
                  <article className="group font-ui cursor-pointer" data-article-card="">
                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[16px]">
                      <img
                        src={article.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        data-article-overlay=""
                        className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition-all duration-300 backdrop-blur-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] group-hover:opacity-100"
                      >
                        <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                          <div className="mb-4 flex items-center justify-center gap-3">
                            <span className="hidden sm:inline-block h-px w-10 md:w-16 bg-[#FFE04C]/30"></span>
                            <h3 className="text-[18px] md:text-[20px] font-semibold text-[#FFE04C]">
                              {article.category}
                            </h3>
                            <span className="hidden sm:inline-block h-px w-10 md:w-16 bg-[#FFE04C]/30"></span>
                          </div>
                          <p className="text-xs text-slate-50/90 md:text-sm md:max-w-md">
                            {article.excerpt}
                          </p>
                          <button
                            className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#FFE04C] md:text-sm"
                            type="button"
                          >
                            <span>{"بیشتر بدانید"}</span>
                            <span className="text-base md:text-lg">{"›"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-[28px] flex flex-col px-1 pb-[28px]">
                      <h3
                        data-article-title=""
                        className="font-ui text-sm font-semibold text-slate-900 transition-colors duration-300 md:text-base group-hover:text-[#155D57]"
                      >
                        {article.title}
                      </h3>
                      <span className="mt-3 h-[2px] w-20 rounded-full bg-[#155D57]/40 transition-all duration-300 group-hover:w-32 group-hover:bg-[#155D57]"></span>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
