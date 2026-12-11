import Image from "next/image";
import { PageHero } from "@/components/website/page-hero";
import { FaqHeading } from "@/components/website/faq-heading";
import { FaqAccordion } from "@/components/website/faq-accordion";
import { contactDetails } from "@/components/website/contact-details";
import { ContactForm } from "./contact-form";
import { contactIntroduction, contactQuestions } from "./contact-content";
import styles from "./contact.module.css";

function ContactChannels() {
  return (
    <div className={`${styles.channels} bg-[#363535]/50 backdrop-blur-[10px]`}>
      <a href={contactDetails.phoneHref} className={styles.channel}>
        <Image src="/approved-home/phone1.svg" width={40} height={40} alt="" />
        <span>
          <span dir="ltr">{contactDetails.phone}</span>
          <small>تماس مستقیم</small>
        </span>
      </a>
      <a href={contactDetails.emailHref} className={styles.channel}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        </svg>
        <span>
          <span dir="ltr">{contactDetails.email}</span>
          <small>ارسال پیام</small>
        </span>
      </a>
    </div>
  );
}

function SupportCard() {
  return (
    <aside className={styles.support} aria-label="ارتباط با تیم هویدا">
      <Image
        className={styles.supportBackdrop}
        src="/assets/contact/team-mobile.webp"
        fill
        sizes="(min-width:1024px) 1px,100vw"
        alt=""
      />
      <div className={styles.supportContent}>
        <Image
          src="/assets/contact/support.webp"
          width={221}
          height={276}
          className={styles.mascot}
          alt="همراه هویدا با تلفن"
        />
        <div className={styles.contactPill}>
          <a href="#contact-form">ثبت مشاوره</a>
          <a href={contactDetails.phoneHref} dir="ltr">
            {contactDetails.phone}
          </a>
        </div>
        <p>
          مشتاق <span>شنیدن</span> صدای شما هستیم
        </p>
      </div>
    </aside>
  );
}

export function ContactPageContent() {
  return (
    <>
      <PageHero
        headingId="contact-title"
        imageOverlay="none"
        desktopImage="/assets/contact/hero-desktop.webp"
        mobileImage="/assets/contact/hero-mobile.webp"
        title={
          <>
            با <span className="text-[#F8D838]">هویدا</span> در تماس باشید
          </>
        }
        description="یک گفت‌وگوی ساده، شروع یک همکاری جدی"
      >
        <ContactChannels />
      </PageHero>
      <section className={styles.introduction} aria-label="گفت‌وگو با هویدا">
        <p>{contactIntroduction}</p>
      </section>
      <section className={styles.formSection} aria-labelledby="contact-form-title">
        <div className={styles.formStage}>
          <div className={styles.teamImage}>
            <Image
              src="/assets/contact/team.webp"
              fill
              sizes="(min-width:1024px) 850px,1px"
              alt="تیم تبلیغاتی هویدا در حال همکاری"
            />
            <span>تیم تبلیغاتی هویدا</span>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className={styles.lower} aria-labelledby="contact-faq-title">
        <div className={styles.lowerInner}>
          <SupportCard />
          <div className={styles.questions}>
            <FaqHeading id="contact-faq-title">سوالات پرتکرار</FaqHeading>
            <FaqAccordion items={contactQuestions} idPrefix="contact-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
