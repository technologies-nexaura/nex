import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  webServer: { command: process.env.E2E_USE_PRODUCTION === "1" ? "npm run serve -- --port 3139" : "npm run dev -- --port 3139", url: "http://localhost:3139/en", reuseExistingServer: false, timeout: 120000, env: { NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA", NEXT_PUBLIC_SITE_URL: "https://example.com" } },
  use: { baseURL: "http://localhost:3139" },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "chromium-tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 } } },
    { name: "firefox-tablet", use: { ...devices["Desktop Firefox"], viewport: { width: 768, height: 1024 } } },
    { name: "webkit-mobile", use: { ...devices["iPhone 13"] } },
  ],
});
