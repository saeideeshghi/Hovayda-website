import Image from "next/image";
import Link from "next/link";
import { cooperationSteps } from "./services-content";
import styles from "./services-page.module.css";

export function ServicesProcess() {
  return (
    <section className={styles.process} aria-labelledby="process-title">
      <h2 id="process-title">فرایند همکاری</h2>
      <p className={styles.processIntro}>
        از <span>کجا</span> شروع می‌کنیم و به <span>کجا</span> می‌رسیم
      </p>
      <ol className={styles.steps}>
        {cooperationSteps.map((step, index) => (
          <li key={step.title}>
            <div className={styles.stepIcon}>
              <Image
                src={`/assets/services-page/step-${index + 1}.svg`}
                alt={`مرحله ${index + 1}`}
                width={130}
                height={130}
              />
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {index < 3 && (
              <Image
                className={styles.processArrow}
                src="/assets/services-page/process-arrow.svg"
                alt=""
                width={167}
                height={21}
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
export function ServicesConsultation() {
  return (
    <section id="cooperation" className={styles.consultation} aria-labelledby="cooperation-title">
      <div className={styles.consultationInner}>
        <p>
          در مسیر همکاری با هویدا، شما هیچ‌وقت تنها نیستید. ما کار را با شنیدن دقیق نیازها و اهداف
          شما شروع می‌کنیم و در تمام مراحل، با شفافیت و ارتباط مستمر کنار شما هستیم. هر قدم از
          فرایند با برنامه‌ریزی مشخص پیش می‌رود تا با خیال راحت، تمرکزتان را روی رشد کسب‌وکارتان
          بگذارید و نتیجه‌ای قابل اعتماد و مؤثر دریافت کنید.
        </p>
        <div className={styles.consultationActions}>
          <h2 id="cooperation-title">
            با <span>هویدا</span> در تماس باشید
          </h2>
          <div className={styles.contactPill}>
            <Link href="/contact" prefetch={false}>
              ثبت مشاوره
            </Link>
            <a href="tel:+985197767101" dir="ltr">
              051-97767101
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
