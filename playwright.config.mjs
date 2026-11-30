// End-to-end tests for the prototype. Each test title starts with the story and
// acceptance-criterion IDs it checks, so results trace back to docs/03-use-cases/stories.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30_000,
  fullyParallel: true,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }], ["html", { open: "never" }]],
  use: { baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure" },
  webServer: { command: "python3 -m http.server 4173 --directory app", url: "http://127.0.0.1:4173/index.html", reuseExistingServer: true, stdout: "ignore", stderr: "ignore" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } }, testIgnore: /mobile\.spec/ },
    { name: "phone", use: { ...devices["iPhone 13"], browserName: "chromium" }, testMatch: /mobile\.spec/ },
  ],
});
