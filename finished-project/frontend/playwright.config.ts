import { defineConfig, devices } from "@playwright/test";

// The API and SQL Server must be running. The UI starts on its own.
// Uses the installed Google Chrome, so there is no browser to download.
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:5173", trace: "retain-on-failure" },
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
  webServer: { command: "npm run dev", url: "http://localhost:5173", reuseExistingServer: true },
});
