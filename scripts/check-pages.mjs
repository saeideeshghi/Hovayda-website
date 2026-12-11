import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
const prefix = "/Hovayda-website";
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
    for (const route of ["", "services/", "contact/", "faq/"]) {
      const response = await page.goto(`http://127.0.0.1:3200${prefix}/${route}`);
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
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
    "PASS: 4 routes at desktop/mobile, fonts, images, overflow, client navigation and active menu; no browser/network errors.",
  );
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
