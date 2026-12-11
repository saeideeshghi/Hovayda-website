/* eslint-disable @next/next/no-img-element -- Original local artwork from the approved design. */
import Link from "next/link";
import styles from "./consultation-cta.module.css";
export function ConsultationCta() {
  return (
    <section className="relative z-10 text-white w-full">
      <div className="w-full mx-auto">
        <div className="relative overflow-hidden">
          <img
            src="/approved-home/cta-bg.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover blur-[8px] md:blur-[8px] scale-105"
          />
          <div className="absolute inset-0 bg-slate-900/50"></div>
          <div className="relative z-10 py-10 md:py-12 flex flex-col items-center text-center gap-6">
            <div className="font-signature flex items-center justify-center gap-3 md:gap-4 mb-2 text-lg md:text-4xl">
              <span className="hidden sm:inline-block h-px w-10 md:w-16 bg-[#FFE04C]/30"></span>
              <span>
                {" با "}
                <span className="text-[#FFE04C]">{"هویدا"}</span>
                {" وارد جهان تبلیغات شوید "}
              </span>
              <span className="hidden sm:inline-block h-px w-10 md:w-16 bg-[#FFE04C]/30"></span>
            </div>
            <div className="flex items-center gap-2 md:gap-2">
              <Link
                href="/contact#contact-form"
                className={`${styles.link} px-0 py-0 rounded-full text-sm md:text-2xl font-semibold`}
              >
                {" مشاوره‌ی رایگان "}
                <span className={styles.phone} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
