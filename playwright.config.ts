import { defineConfig, devices } from "@playwright/test";

const PORT = 4322;

// End-to-end tests run against the production build, which `npm run test:e2e` makes first.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // Safari's engine scrolls and focuses differently, so test the terminal and the views there too.
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
      testMatch: /(terminal|views)\.spec\.ts/,
    },
    // Firefox scrolls differently from the prompt. It can't imitate a phone: skip the touch tests.
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
      testMatch: /terminal\.spec\.ts/,
      grepInvert: /on a touch screen/,
    },
  ],
  webServer: {
    command: `npx astro preview --port ${PORT} --ignore-lock`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
