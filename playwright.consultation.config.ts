import { defineConfig, devices } from "@playwright/test";
const baseURL = "http://127.0.0.1:3198";
export default defineConfig({
  testDir: "./tests/contract",
  outputDir: "./test-results/contract",
  use: { baseURL, serviceWorkers: "block" },
  webServer: {
    command: "npm run build && npm run start -- --hostname 127.0.0.1 --port 3198",
    env: { NEXT_PUBLIC_CONSULTATION_PATH: "/api/consultations" },
    url: baseURL,
    timeout: 180000,
    reuseExistingServer: false,
  },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 7"] },
  ],
});
