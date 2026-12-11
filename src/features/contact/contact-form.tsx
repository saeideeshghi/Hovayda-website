"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactDetails } from "@/components/website/contact-details";
import { serviceCatalog } from "@/content/service-catalog";
import styles from "./contact.module.css";

const normalizeDigits = (text: string) =>
  text.replace(/[۰-۹٠-٩]/g, (char) => String(char.charCodeAt(0) - (char >= "۰" ? 1776 : 1632)));

export function ContactForm() {
  const [message, setMessage] = useState("");
  const subjectRef = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get("service");
    const subject = serviceCatalog.find(
      (item) => item.id === requested || item.consultation === requested,
    );
    if (subject && subjectRef.current) subjectRef.current.value = subject.consultation;
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      `ارسال آنلاین فرم هنوز فعال نیست. برای ثبت درخواست، با ${contactDetails.phone} تماس بگیرید یا به ایمیل هویدا پیام بدهید. اطلاعاتی ارسال نشده است.`,
    );
  }
  return (
    <form
      id="contact-form"
      className={styles.form}
      aria-labelledby="contact-form-title"
      onSubmit={submit}
    >
      <h2 id="contact-form-title" className="font-signature">
        پیشنهاد همکاری با <span>هویدا</span>
      </h2>
      <p className={styles.formNote}>
        درخواست شما در کمتر از ۲۴ ساعت توسط همکاران ما بررسی و پاسخ داده خواهد شد.
      </p>
      <div className={styles.fields}>
        <label className={styles.name}>
          <span className="sr-only">نام و نام خانوادگی</span>
          <input
            name="name"
            placeholder="نام و نام خانوادگی"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            onBlur={(event) => {
              event.currentTarget.value = event.currentTarget.value.trim();
            }}
          />
        </label>
        <label className={styles.phone}>
          <span className="sr-only">شماره تماس</span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="شماره تماس"
            autoComplete="tel"
            required
            maxLength={16}
            minLength={8}
            pattern="[+0-9۰-۹٠-٩() -]{8,16}"
            onBlur={(event) => {
              event.currentTarget.value = normalizeDigits(event.currentTarget.value);
            }}
          />
        </label>
        <label className={styles.subject}>
          <span className="sr-only">موضوع</span>
          <select ref={subjectRef} name="subject" defaultValue="" required>
            <option value="" disabled>
              موضوع
            </option>
            {serviceCatalog.map((item) => (
              <option key={item.id} value={item.consultation}>
                {item.consultation}
              </option>
            ))}
            <option value="پشتیبانی">پشتیبانی</option>
            <option value="سایر">سایر</option>
          </select>
        </label>
        <label className={styles.email}>
          <span className="sr-only">آدرس ایمیل</span>
          <input
            name="email"
            type="email"
            placeholder="آدرس ایمیل"
            autoComplete="email"
            maxLength={254}
          />
        </label>
        <label className={styles.message}>
          <span className="sr-only">متن یا سوال مد نظر</span>
          <textarea
            name="message"
            placeholder="متن یا سوال مد نظر..."
            required
            minLength={5}
            maxLength={2000}
            rows={4}
          />
        </label>
      </div>
      <div className={styles.formActions}>
        <label className={styles.confirm}>
          <input
            type="checkbox"
            required
            name="confirmation"
            title="تأیید دستی؛ سرویس ضدربات هنوز متصل نشده است"
          />
          من ربات نیستم
        </label>
        <button type="submit">ارسال</button>
      </div>
      {message && (
        <p role="status" className={styles.status}>
          {message} <a href={contactDetails.phoneHref}>تماس با هویدا</a>
        </p>
      )}
    </form>
  );
}
