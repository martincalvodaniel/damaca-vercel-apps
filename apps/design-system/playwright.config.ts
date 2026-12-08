import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:3910"

export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  use: {
    baseURL,
    browserName: "chromium",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 320, height: 800 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: "bun run build && bun run e2e/serve-static.mjs",
    url: baseURL,
    timeout: 120_000,
  },
})
