/* eslint-disable @next/next/no-img-element -- Exact local artwork and sizing from the approved reference. */
import type { PanelProps } from "./site-header";
export function Panels({
  pastHero,
  overlay,
  openOverlay,
  closeOverlay,
  authTab,
  setAuthTab,
  dialogRef,
  handleSubmit,
  message,
  handleBackdrop,
}: PanelProps) {
  return (
    <>
      <div
        className={overlay === "search" ? "fixed inset-0 z-40" : "fixed inset-0 z-40 hidden"}
        ref={overlay === "search" ? dialogRef : null}
        onClick={handleBackdrop}
        id="search-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="جستجو در هویدا"
        tabIndex={-1}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900/95 border border-[#259086]/40 shadow-2xl px-4 py-4 md:px-5 md:py-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm md:text-[15px] text-slate-100">{" جستجو در هویدا "}</span>
              <button
                onClick={closeOverlay}
                id="search-close"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/40 p-2"
                type="button"
              >
                <span className="sr-only">{"بستن جستجو"}</span>
                <span className="relative inline-block w-5 h-5">
                  <span className="absolute left-0 top-1/2 block w-5 h-0.5 bg-white -translate-y-1/2 rotate-45"></span>
                  <span className="absolute left-0 top-1/2 block w-5 h-0.5 bg-white -translate-y-1/2 -rotate-45"></span>
                </span>
              </button>
            </div>
            <div className="mt-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="مثلاً: کمپین اینستاگرام، سئو، هویت بصری..."
                  className="w-full rounded-full bg-white/10 border border-white/30 px-10 py-2.5 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  required
                  aria-label="مثلاً: کمپین اینستاگرام، سئو، هویت بصری..."
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 opacity-80">
                  <img src="/approved-home/search.png" alt="" className="w-4 h-4" />
                </span>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              {" چند نمونه برای جستجو: «نمونه‌کار اینستاگرام»، «آموزش سئو»، «طراحی هویت بصری». "}
            </p>
          </div>
        </div>
      </div>
      <div
        className={overlay === "auth" ? "fixed inset-0 z-50" : "fixed inset-0 z-50 hidden"}
        ref={overlay === "auth" ? dialogRef : null}
        onClick={handleBackdrop}
        id="auth-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="حساب کاربری هویدا"
        tabIndex={-1}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="w-full max-w-md rounded-3xl bg-slate-900/95 border border-[#259086]/40 shadow-2xl px-5 py-6 md:px-7 md:py-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base md:text-lg font-semibold text-white">
                {" حساب کاربری هویدا "}
              </h2>
              <button
                onClick={closeOverlay}
                id="auth-close"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/40 p-2"
                type="button"
              >
                <span className="sr-only">{"بستن"}</span>
                <span className="relative inline-block w-5 h-5">
                  <span className="absolute left-0 top-1/2 block w-5 h-0.5 bg-white -translate-y-1/2 rotate-45"></span>
                  <span className="absolute left-0 top-1/2 block w-5 h-0.5 bg-white -translate-y-1/2 -rotate-45"></span>
                </span>
              </button>
            </div>
            <div className="flex items-center mb-5 bg-slate-800/80 rounded-full p-1 text-xs md:text-sm">
              <button
                onClick={() => setAuthTab("login")}
                aria-pressed={authTab === "login"}
                className={
                  authTab === "login"
                    ? "flex-1 py-2 rounded-full text-center text-white bg-[#259086] shadow"
                    : "flex-1 py-2 rounded-full text-center text-slate-200 hover:text-white"
                }
                type="button"
                data-auth-tab="login"
              >
                {" ورود "}
              </button>
              <button
                onClick={() => setAuthTab("register")}
                aria-pressed={authTab === "register"}
                className={
                  authTab === "register"
                    ? "flex-1 py-2 rounded-full text-center text-white bg-[#259086] shadow"
                    : "flex-1 py-2 rounded-full text-center text-slate-200 hover:text-white"
                }
                type="button"
                data-auth-tab="register"
              >
                {" ثبت‌نام "}
              </button>
            </div>
            <form
              className={authTab === "login" ? "space-y-4" : "hidden space-y-4"}
              onSubmit={handleSubmit}
              id="auth-form-login"
            >
              <div className="space-y-1.5">
                <label className="block text-xs md:text-[13px] text-slate-200">
                  {" ایمیل یا شماره موبایل "}
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  placeholder="you@example.com"
                  required
                  aria-label="you@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs md:text-[13px] text-slate-200">
                  {" رمز عبور "}
                </label>
                <input
                  type="password"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  placeholder="••••••••"
                  required
                  aria-label="••••••••"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-3.5 h-3.5 rounded border-slate-500 bg-slate-800 text-[#259086] focus:ring-0"
                  />
                  <span>{"مرا به خاطر بسپار"}</span>
                </label>
                <button type="button" className="text-[#FCA311] hover:underline">
                  {" فراموشی رمز عبور؟ "}
                </button>
              </div>
              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center rounded-full bg-[#FCA311] text-slate-900 font-semibold text-sm md:text-[15px] py-2.5 transition-colors duration-200 hover:bg-[#fbbf24]"
              >
                {" ورود به هویدا "}
              </button>
              <p className="mt-2 text-[11px] text-slate-400 text-center">
                {" با ورود، "}
                <a href="#rules" className="text-[#FCA311] hover:underline">
                  {"شرایط و قوانین"}
                </a>
                {" را می‌پذیری. "}
              </p>
            </form>
            <form
              className={authTab === "register" ? "space-y-4" : "hidden space-y-4"}
              onSubmit={handleSubmit}
              id="auth-form-register"
            >
              <div className="space-y-1.5">
                <label className="block text-xs md:text-[13px] text-slate-200">
                  {" نام کامل "}
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  placeholder="نام و نام خانوادگی"
                  required
                  aria-label="نام و نام خانوادگی"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs md:text-[13px] text-slate-200">
                  {" ایمیل یا شماره موبایل "}
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  placeholder="you@example.com"
                  required
                  aria-label="you@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs md:text-[13px] text-slate-200">
                  {" رمز عبور "}
                </label>
                <input
                  type="password"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
                  placeholder="حداقل ۸ کاراکتر"
                  required
                  aria-label="حداقل ۸ کاراکتر"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center rounded-full bg-[#259086] text-white font-semibold text-sm md:text-[15px] py-2.5 transition-colors duration-200 hover:bg-[#1f7a71]"
              >
                {" ساخت حساب "}
              </button>
              <p className="mt-2 text-[11px] text-slate-400 text-center">
                {" با ساخت حساب، "}
                <a href="#rules" className="text-[#FCA311] hover:underline">
                  {"شرایط و قوانین"}
                </a>
                {" را می‌پذیری. "}
              </p>
            </form>
          </div>
        </div>
      </div>
      <button
        onClick={() => openOverlay("chat")}
        aria-expanded={overlay === "chat"}
        className={
          pastHero
            ? "fixed bottom-4 left-4 sm:bottom-6 sm:left-6 cursor-pointer z-40 inline-flex items-center justify-center rounded-full bg-[#F8D838] text-white w-14 h-14 shadow-lg shadow-black/40 hover:bg-[#fbbf24] transition-all duration-200"
            : "fixed bottom-4 left-4 sm:bottom-6 sm:left-6 cursor-pointer z-40 inline-flex items-center justify-center rounded-full bg-[#F8D838] text-white w-14 h-14 shadow-lg shadow-black/40 hover:bg-[#fbbf24] transition-all duration-200 hidden"
        }
        id="chat-toggle"
        aria-label="گفت‌وگو با هویدا"
        type="button"
      >
        <img src="/approved-home/sup.png" alt="گفت‌وگو آنلاین" className="w-10 h-10" />
      </button>
      <div
        className={
          overlay === "chat"
            ? "fixed bottom-20 left-4 sm:bottom-24 sm:left-6 z-40 w-72 sm:w-80 rounded-2xl bg-slate-900/95 border border-[#259086]/40 shadow-2xl p-4 text-right"
            : "hidden fixed bottom-20 left-4 sm:bottom-24 sm:left-6 z-40 w-72 sm:w-80 rounded-2xl bg-slate-900/95 border border-[#259086]/40 shadow-2xl p-4 text-right"
        }
        ref={overlay === "chat" ? dialogRef : null}
        onClick={handleBackdrop}
        id="chat-panel"
        role="dialog"
        aria-modal="true"
        aria-label="گفت‌وگو آنلاین با هویدا"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <img src="/approved-home/hoveyda-mascot.png" alt="Hoveyda chat" className="w-7 h-7" />
            <div>
              <p className="text-[13px] font-semibold text-white">{" گفت‌وگو آنلاین با هویدا "}</p>
              <p className="text-[11px] text-slate-300">
                {" اطلاعاتت رو بنویس تا ادامه گفتگو رو شروع کنیم. "}
              </p>
            </div>
          </div>
          <button
            onClick={closeOverlay}
            id="chat-close"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/40 p-1.5"
            type="button"
          >
            <span className="sr-only">{"بستن"}</span>
            <span className="relative inline-block w-4 h-4">
              <span className="absolute left-0 top-1/2 block w-4 h-0.5 bg-white -translate-y-1/2 rotate-45"></span>
              <span className="absolute left-0 top-1/2 block w-4 h-0.5 bg-white -translate-y-1/2 -rotate-45"></span>
            </span>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 text-[12px]">
          <div className="space-y-1">
            <label className="block text-slate-200">{"نام و نام خانوادگی"}</label>
            <input
              type="text"
              className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3 py-1.5 text-[12px] text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
              placeholder="مثلاً: علی رضایی"
              required
              aria-label="مثلاً: علی رضایی"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-slate-200">{"شماره تلفن"}</label>
            <input
              type="tel"
              dir="ltr"
              className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3 py-1.5 text-[12px] text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent"
              placeholder="09XXXXXXXXX"
              required
              aria-label="09XXXXXXXXX"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-slate-200">{"پیام اولیه"}</label>
            <textarea
              rows={3}
              className="w-full rounded-xl bg-slate-800/80 border border-slate-600 px-3 py-1.5 text-[12px] text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#259086] focus:border-transparent resize-none"
              placeholder="خیلی کوتاه بگو در چه موردی می‌خوای صحبت کنیم..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center rounded-full bg-[#259086] text-white font-semibold text-[12px] py-2 transition-colors duration-200 hover:bg-[#1f7a71]"
          >
            {" شروع گفت‌وگو "}
          </button>
        </form>
      </div>
      {message && (
        <p role="status" className="submission-notice">
          {message}
        </p>
      )}
    </>
  );
}
