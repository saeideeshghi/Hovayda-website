import { spawnSync } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Next links use basePath automatically. Public image/font URLs (including CSS
// and serialized RSC payloads) need the same prefix in the static artifact.
// Source: https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/Hovayda-website";
if (!/^\/[A-Za-z0-9._-]+$/.test(basePath)) throw new Error("Invalid Pages base path");
const result = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  stdio: "inherit",
  env: { ...process.env, GITHUB_PAGES: "true", NEXT_PUBLIC_BASE_PATH: basePath },
});
if (result.status !== 0) process.exit(result.status || 1);

async function prefixAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await prefixAssets(file);
    else if (/\.(html|css|js|txt|json)$/.test(entry.name)) {
      const content = await readFile(file, "utf8");
      const updated = content.replace(/(?<![\w/.-])\/(approved-home|assets)\//g, `${basePath}/$1/`);
      if (updated !== content) await writeFile(file, updated);
      // Some Windows exports put segment payloads in nested directories while
      // the browser requests dot-separated names. Keep a portable static alias.
      const relative = path.relative("out", file).split(path.sep);
      const segment = relative.findIndex((part) => part.startsWith("__next."));
      if (entry.name.endsWith(".txt") && segment >= 0 && segment < relative.length - 1) {
        const alias = path.join(
          "out",
          ...relative.slice(0, segment),
          relative.slice(segment).join("."),
        );
        await writeFile(alias, updated);
      }
    }
  }
}
await prefixAssets("out");
await writeFile("out/.nojekyll", "");
console.log(`GitHub Pages artifact ready at ${basePath}/`);
