"use client";

import { useRef, useState, type FormEvent } from "react";
import { useHydrated } from "@/components/website/use-hydrated";
import { parseLoginPhone } from "./login";
import styles from "./login.module.css";

export function LoginForm() {
  const ready = useHydrated();
  const phoneInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = phoneInput.current;
    if (!phone) return;
    const result = parseLoginPhone(phone.value);
    if ("error" in result) {
      setError(result.error);
      phone.focus();
      return;
    }
    setError("");
    // A real challenge and OTP transport belong to the authentication integration.
    setNotice("ورود و ثبت‌نام هنوز فعال نیست. شماره‌ای ارسال یا ذخیره نشد.");
  }

  return (
    <form
      id="login-form"
      onSubmit={submit}
      onChange={() => {
        setError("");
        setNotice("");
      }}
    >
      <input
        ref={phoneInput}
        disabled={!ready}
        className={styles.phone}
        type="tel"
        dir="ltr"
        inputMode="tel"
        autoComplete="tel"
        maxLength={20}
        aria-label="شماره موبایل"
        aria-invalid={Boolean(error)}
        aria-describedby="login-message"
        placeholder="09123456789"
      />
      <button type="submit" className={styles.submit} disabled={!ready}>
        ورود/ثبت نام
      </button>
      <label className={styles.check}>
        <input type="checkbox" aria-describedby="challenge-hint" /> ربات نیستم
      </label>
      <span className={styles.hint} id="challenge-hint">
        این گزینه فقط نمایشی است.
      </span>
      <div id="login-message" role="status" className={styles.message}>
        {error || notice}
      </div>
    </form>
  );
}
