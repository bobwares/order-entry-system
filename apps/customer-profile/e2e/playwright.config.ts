/**
 * App: Customer Profile
 * Package: e2e
 * File: playwright.config.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Configures Playwright end-to-end coverage for the customer-profile workspace.
 */

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3100",
    trace: "on-first-retry"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],
  webServer: [
    {
      command:
        "cd ../api && PORT=3101 WEB_URL=http://localhost:3100 CUSTOMER_PROFILE_DATA_FILE=/tmp/customer-profile-playwright.json pnpm dev",
      url: "http://localhost:3101/health",
      reuseExistingServer: false,
      timeout: 120_000
    },
    {
      command:
        "cd ../web && PORT=3100 NEXT_PUBLIC_API_URL=http://localhost:3101 pnpm dev",
      url: "http://localhost:3100",
      reuseExistingServer: false,
      timeout: 120_000
    }
  ]
});
