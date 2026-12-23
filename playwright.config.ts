import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3847",
  },
  webServer: process.env.CI
    ? undefined
    : {
        command: "npm run start -- -H 127.0.0.1 -p 3847",
        port: 3847,
        reuseExistingServer: true,
      },
});