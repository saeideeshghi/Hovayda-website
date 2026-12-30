import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "/Hovayda-website";
async function paths(type) {
  const entries = JSON.parse(await readFile("src/content/" + type + ".json", "utf8"));
  return entries.map(({ slug }) => (type === "projects" ? "portfolio" : type) + "/" + slug + "/");
}
const routes = [
  "",
  "services/",
  "contact/",
  "faq/",
  "login/",
  "articles/",
  "portfolio/",
  "about/",
  ...(await paths("projects")),
  ...(await paths("articles")),
];
const root = path.resolve("out");
const types = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".txt": "text/plain",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".ico": "image/x-icon",
};
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith(prefix + "/")) {
      res.writeHead(404).end();
      return;
    }
    let file = path.resolve(root, "." + decodeURIComponent(url.pathname.slice(prefix.length)));
    if (!file.startsWith(root + path.sep) && file !== root) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(3200, "127.0.0.1", resolve));
const browser = await chromium.launch();
const page = await browser.newPage();
const failures = [];
page.on("pageerror", (error) => failures.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
});
try {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    console.log("Checking", routes.length, "pages at", width);
    for (const route of routes) {
      const response = await page.goto(`http://127.0.0.1:3200${prefix}/${route}`);
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      // Trigger lazy loading without changing server-rendered attributes.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
          window.scrollTo(0, y);
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
        }
        window.scrollTo(0, 0);
      });
      await page.waitForFunction(() =>
        Array.from(document.images).every(
          (image) => image.complete || !image.getClientRects().length,
        ),
      );
      if (route !== "login/") {
        const compact = width <= 1100;
        if (compact) await page.getByRole("button", { name: "منو" }).click();
        const toggle = compact
          ? page.getByRole("switch", { name: "حالت تیره" })
          : page.getByRole("button", { name: "حالت تاریک" });
        await toggle.click();
        await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
          false,
          route + " (dark)",
        );
        await toggle.click();
        await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
        if (compact) await page.keyboard.press("Escape");
      }
      const broken = await page
        .locator("img")
        .evaluateAll((imgs) =>
          imgs.filter((img) => img.complete && !img.naturalWidth).map((img) => img.src),
        );
      assert.deepEqual(broken, [], `Images ${width} ${route}`);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
      );
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`http://127.0.0.1:3200${prefix}/`);
  await page
    .getByRole("navigation", { name: "منوی اصلی", exact: true })
    .getByRole("link", { name: "خدمات", exact: true })
    .click();
  await page.waitForURL(`**${prefix}/services/`);
  assert.equal(
    await page
      .getByRole("navigation", { name: "منوی اصلی", exact: true })
      .locator('[aria-current="page"]')
      .innerText(),
    "خدمات",
  );
  assert.deepEqual(failures, []);
  console.log(
    `PASS: ${routes.length} routes, desktop/mobile, themes, images, overflow and navigation.`,
  );
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
