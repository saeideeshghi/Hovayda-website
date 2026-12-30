import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const directory = "docs/verification/states";
const samples = [
  ["why", "وقتشه هویدا باشی", "/", ".why > a", null, 68],
  ["footer", "مشاورهٔ رایگان", "/", "footer .call .consult-action", "footer .call"],
  ["social", "شبکه‌های اجتماعی", "/", ".social .telegram", ".foot", 8],
  ["header", "درخواست مشاوره", "/", "header .button", ".header-actions", 12],
  ["hero", "دربارهٔ پروژه‌ات بگو", "/articles", ".glass .consult-action", ".hero .glass"],
  [
    "contents",
    "فهرست مقاله",
    "/articles/automation",
    ".reading aside a:nth-of-type(2)",
    ".reading aside",
    12,
  ],
  ["consult", "دکمهٔ انتهای مقاله", "/articles/automation", ".reading .button", null, 12],
  ["related", "مطالب مرتبط", "/articles/automation", ".related .grid a", null, 16],
  [
    "project-photos",
    "تصاویر پروژه، بدون تغییر",
    "/portfolio/ilia",
    ".project .grid:not(.two) img",
    ".project .grid:not(.two)",
  ],
  ["portfolio", "کارت نمونه‌کار", "/portfolio", ".gallery a", null, 26],
  ["service", "مشاورهٔ خدمت", "/services", ".service a", null, 38],
  [
    "featured",
    "جزئیات پروژه",
    "/",
    "a[href='/portfolio/dorehami']",
    "section[aria-labelledby='featured-title']",
  ],
  [
    "download",
    "دانلود دورهمی",
    "/",
    "section[aria-labelledby='featured-title'] a.button",
    "section[aria-labelledby='featured-title']",
  ],
  ["expertise", "کارت حوزهٔ تخصصی", "/", ".hovayda-card:nth-of-type(2)", null, 20],
  ["more", "لینک‌های روی زمینهٔ روشن", "/", ".preview .row a", null, 18],
  ["article", "کارت مقاله و خط زیر عنوان", "/", ".preview .grid a", null, 18],
  ["blog", "فهرست مقالات", "/articles", ".articles.index .grid a", null, 16],
  ["faq-pill", "نوار مشاورهٔ سوالات", "/faq", ".faq-help .consultation-links a", ".faq-help"],
  [
    "contact-pill",
    "ثبت مشاوره",
    "/contact",
    ".contact-bottom aside a",
    ".contact-bottom aside",
    12,
  ],
  ["draft", "فرم تماس", "/contact", "#consult button[type=submit]", "#consult", 20],
  ["compact", "منوی ثابت", "/contact", "header nav a", "header", 16],
  ["top", "بازگشت به بالا", "/contact", ".back-to-top", null, 22],
  ["login", "دکمهٔ ورود", "/login", "#login-form button", "#login-form", 16],
];

await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.PREVIEW_URL ?? "http://127.0.0.1:3100",
    viewport: { width: 1440, height: 1024 },
    reducedMotion: "reduce",
  });
  let last;
  for (const [name, , route, selector, frame, padding = 0] of samples) {
    await page.mouse.move(0, 0);
    if (last !== route) {
      const response = await page.goto(route);
      if (!response?.ok()) throw Error(route);
      await page.evaluate(() => document.fonts.ready);
      last = route;
    }
    const target = page.locator(selector).first();
    const area = frame ? page.locator(frame).first() : target;
    if (name === "header") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('header[data-mode="hero"]').waitFor();
    } else if (name === "compact" || name === "top") {
      await page.evaluate(() => window.scrollTo(0, window.innerHeight + 100));
      await page.locator('header[data-mode="compact"]').waitFor();
      await page.locator('.back-to-top[aria-hidden="false"]').waitFor();
    } else {
      await area.evaluate((el) => el.scrollIntoView({ block: "center" }));
    }
    await area.evaluate(async (el) =>
      Promise.all([...el.querySelectorAll("img")].map((img) => img.decode())),
    );
    const box = await area.boundingBox();
    if (!box) throw Error(selector);
    const x = Math.max(0, box.x - padding);
    const y = Math.max(0, box.y - padding);
    const clip = {
      x,
      y,
      width: Math.min(1440 - x, box.width + 2 * padding),
      height: Math.min(1024 - y, box.height + 2 * padding),
    };
    for (const state of ["base", "hover"]) {
      if (state === "hover") {
        if (name === "login") await page.locator("input[type=tel]").focus();
        await target.hover();
      }
      await page.screenshot({
        path: directory + "/" + name + "-" + state + ".png",
        clip,
        animations: "disabled",
      });
    }
  }
} finally {
  await browser.close();
}

const cards = samples
  .map(
    ([id, label]) => `<section id="${id}"><h2>${label}</h2><div>
  <figure><figcaption>عادی</figcaption><img loading="lazy" src="states/${id}-base.png" alt="${label} در حالت عادی"></figure>
  <figure><figcaption>هاور</figcaption><img loading="lazy" src="states/${id}-hover.png" alt="${label} هنگام هاور"></figure>
</div></section>`,
  )
  .join("\n");
await writeFile(
  "docs/verification/hovers.html",
  `<!doctype html>
<html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>بازبینی هاورهای هویدا</title>
<style>
@font-face{font-family:Peyda;src:url("../../public/fonts/Peyda-clean.ttf")}
body{font:18px/1.65 Peyda,sans-serif;background:#f3f6f5;color:#193e39;margin:auto;padding:2vw;max-width:1450px}
header,div{display:flex;align-items:center;justify-content:space-between;gap:14px}
section{padding:18px;margin-block:18px;border-radius:20px;background:white}
h1,h2{margin:0;font-size:24px}h2{font-size:20px}a{color:#156960}
figure{margin:0;flex:1;min-width:0;text-align:center}img{max-width:100%;height:auto}figcaption{color:#55645e;margin:8px 0}
@media(max-width:620px){div{flex-direction:column}figure{width:100%}}
</style>
<header><h1>حالت‌های تعاملی هویدا</h1><a href="compare.html">مقایسه با طرح</a></header>
${cards}</html>\n`,
);
console.log(samples.length, "hover pairs captured");
