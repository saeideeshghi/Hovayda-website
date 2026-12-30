"use client";
import { createElement, Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useHydrated } from "@/components/website/use-hydrated";
import services from "@/content/services.json";
import {
  draftUrl,
  limits,
  otherSubject,
  parseConsultation,
  submitConsultation,
  type FieldError,
} from "./consultation";
import styles from "./form.module.css";

const endpoint = process.env.NEXT_PUBLIC_CONSULTATION_PATH?.trim();
type Status =
  | { kind: "idle" }
  | { kind: "invalid"; issue: FieldError }
  | { kind: "sending" }
  | { kind: "failed" }
  | { kind: "received"; id: string };

function Subject({ invalid, disabled }: { invalid: boolean; disabled: boolean }) {
  const id = useSearchParams().get("service");
  const initial = services.find((service) => String(service.id) === id);
  const placeholder = "موضوع";
  return (
    <select
      disabled={disabled}
      name="subject"
      aria-label={placeholder}
      key={id}
      defaultValue={initial?.title ?? ""}
      aria-invalid={invalid}
      aria-describedby={invalid ? "consult-error" : undefined}
    >
      {/* Match the label that the browser inserts before React hydrates. */}
      <button type="button" aria-hidden="true">
        {createElement("selectedcontent", null, initial?.title ?? placeholder)}
      </button>
      <option value="">{placeholder}</option>
      {services.map((service) => (
        <option key={service.id}>{service.title}</option>
      ))}
      <option>{otherSubject}</option>
    </select>
  );
}

export default function Form() {
  const ready = useHydrated();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const pending = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      pending.current?.abort();
      pending.current = null;
    },
    [],
  );
  const sending = status.kind === "sending";
  const invalid = status.kind === "invalid" ? status.issue.field : null;
  function field(name: keyof typeof limits) {
    return {
      name,
      maxLength: limits[name],
      disabled: sending,
      "aria-invalid": invalid === name,
      "aria-describedby": invalid === name ? "consult-error" : undefined,
    };
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const result = parseConsultation(new FormData(form));
    if ("error" in result) {
      setStatus({ kind: "invalid", issue: result });
      const control = form.elements.namedItem(result.field);
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    if (!endpoint) {
      setStatus({ kind: "idle" });
      window.location.href = draftUrl(result.value);
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setStatus({ kind: "sending" });
    try {
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]);
      const receipt = await submitConsultation(result.value, endpoint, signal);
      if (!controller.signal.aborted) {
        form.reset();
        setStatus({ kind: "received", id: receipt.id });
      }
    } catch {
      if (!controller.signal.aborted) setStatus({ kind: "failed" });
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }
  return (
    <div className={styles.box}>
      <div className={styles.teamPhoto}>
        <span>تیم تبلیغاتی هویدا</span>
      </div>
      <form
        id="consult"
        method="post"
        noValidate
        onSubmit={submit}
        aria-busy={sending}
        onChange={() => {
          if (!sending) setStatus({ kind: "idle" });
        }}
      >
        <h2>درباره‌ی پروژه‌ات بهم بگو</h2>
        <p>در یک یا دو جمله نیازت رو بنویس، وارد کردن شماره تماس یا ایمیل، یکی کافی است.</p>
        <input
          {...field("name")}
          required
          autoComplete="name"
          aria-label="نام و نام خانوادگی"
          placeholder="نام و نام خانوادگی"
        />
        <input
          {...field("phone")}
          type="tel"
          dir="ltr"
          autoComplete="tel"
          aria-label="شماره تماس"
          placeholder="شماره تماس"
        />
        <Suspense
          fallback={
            <select disabled aria-label="موضوع">
              <option>موضوع</option>
            </select>
          }
        >
          <Subject disabled={sending} invalid={invalid === "subject"} />
        </Suspense>
        <input
          {...field("email")}
          type="email"
          dir="ltr"
          autoComplete="email"
          aria-label="آدرس ایمیل"
          placeholder="آدرس ایمیل"
        />
        <textarea
          {...field("message")}
          required
          rows={4}
          aria-label="متن پیام"
          placeholder="متن یا سوال مد نظر ..."
        />
        {status.kind === "invalid" && (
          <p id="consult-error" role="alert">
            {status.issue.error}
          </p>
        )}
        {status.kind === "failed" && (
          <p role="alert">
            ثبت درخواست تأیید نشد. اطلاعات فرم حفظ شده است. می‌توانید دوباره تلاش کنید یا با ما تماس
            بگیرید.
          </p>
        )}
        {status.kind === "received" && (
          <p role="status">
            درخواست ثبت شد. کد پیگیری <bdi>{status.id}</bdi>
          </p>
        )}
        <div className={styles.actions}>
          <small>
            {endpoint
              ? "برای پیگیری از راه تماس واردشده استفاده می‌کنیم."
              : "ارسال نهایی در برنامه ایمیل شما"}
          </small>
          <button type="submit" className="button" disabled={!ready || sending}>
            {!endpoint
              ? "ساخت پیش‌نویس ایمیل"
              : sending
                ? "در حال ارسال…"
                : status.kind === "failed"
                  ? "تلاش دوباره"
                  : "ارسال درخواست"}
          </button>
        </div>
      </form>
    </div>
  );
}
