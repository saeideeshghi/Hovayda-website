import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";
const dir = "docs/verification";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const routes = process.argv.slice(2);
async function captureMenu(page) {
  await page.getByRole("button", { name: "منو" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("navigation").waitFor();
  await page.screenshot({ path: dir + "/menu440.png", animations: "disabled" });
  await dialog.getByRole("button", { name: "جست و جو" }).click();
  await dialog.getByRole("searchbox").fill("پنل داخلی");
  await dialog.locator('a[href="/articles/panel"]').waitFor();
  await page.screenshot({ path: dir + "/search440.png", animations: "disabled" });
}

async function captureShortScreens(page, route) {
  const menu = page.getByRole("dialog");
  for (const [width, height] of [
    [320, 568],
    [568, 320],
  ]) {
    await page.setViewportSize({ width, height });
    if (route === "home") {
      await page.getByRole("button", { name: "منو" }).click();
      await menu.getByRole("link", { name: /ورود/ }).waitFor();
    } else {
      await page.locator("#login-form button").click();
      await page.locator('[aria-invalid="true"]').waitFor();
    }
    const label = route === "home" ? "menu" : "login";
    await page.screenshot({ path: dir + "/" + label + width + ".png", animations: "disabled" });
    if (route === "home") await menu.getByRole("button", { name: "بستن", exact: true }).click();
  }
}

async function slugs(file, section = file) {
  return JSON.parse(await readFile("src/content/" + file + ".json", "utf8")).map(
    (item) => section + "/" + item.slug,
  );
}
try {
  for (const width of [1440, 440]) {
    const page = await browser.newPage({
      viewport: { width, height: 960 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    page.on("pageerror", (err) => {
      process.exitCode = 1;
      console.error(page.url(), err.message);
    });
    for (const route of routes.length
      ? routes
      : [
          "home",
          "login",
          "services",
          "contact",
          "about",
          "faq",
          "portfolio",
          ...(await slugs("projects", "portfolio")),
          "articles",
          ...(await slugs("articles")),
        ]) {
      const url = new URL(
        route === "home" ? "/" : "/" + route,
        process.env.PREVIEW_URL ?? "http://127.0.0.1:3100",
      );
      const login = route === "login";
      await page.setViewportSize({ width, height: login ? (width === 440 ? 956 : 1024) : 960 });
      const response = await page.goto(url.href);
      if (!response?.ok())
        throw new Error("Cannot preview " + url.href + " (" + response?.status() + ")");
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (let y = 0; y < document.body.scrollHeight; y += 750) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 75));
        }
        scrollTo(0, 0);
        await Promise.all(
          [...document.images].filter((el) => el.clientWidth).map((el) => el.decode()),
        );
      });
      if (!login) await page.locator('header[data-mode="hero"]').waitFor();
      const boxes = await page
        .locator("main>*,footer,.intro,.hero>.glass")
        .evaluateAll((elements) => elements.map((el) => [el.offsetTop, el.offsetHeight].join("+")));
      console.log(width, route, boxes.join(" "));
      await page.screenshot({
        path: dir + "/" + route.replaceAll("/", "-") + width + ".png",
        fullPage: true,
        animations: "disabled",
      });
      if (login) {
        await page.locator("input[type=tel]").focus();
        await page.locator("button[type=submit]").hover();
        await page.screenshot({
          path: dir + "/login-hover" + width + ".png",
          fullPage: true,
          animations: "disabled",
        });
        await page.mouse.move(0, 0);
      }
      if (width === 440 && (route === "home" || login)) {
        if (!login) {
          await captureMenu(page);
          await page.getByRole("button", { name: "بستن", exact: true }).click();
        }
        await captureShortScreens(page, route);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
