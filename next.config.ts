import type { NextConfig } from "next";

const pagesExport = process.env.GITHUB_PAGES === "true";
const basePath = pagesExport ? process.env.NEXT_PUBLIC_BASE_PATH || "" : "";

const nextConfig: NextConfig = {
  ...(pagesExport
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {}),
  poweredByHeader: false,
  devIndicators: false,
  ...(!pagesExport
    ? {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }
    : {}),
  cacheComponents: !pagesExport,
  partialPrefetching: !pagesExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
