import { defineConfig, devices } from "@playwright/test";

/**
 * Tests run against the built site in `out/`, the same files that get
 * published. Run `npm run build` first.
 *
 * The files are served by Cloudflare's own local tool (`wrangler dev`), using
 * the settings in wrangler.jsonc. That way the tests see the same behavior as
 * the live site: the same 404 page, the same redirects, the same headers.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:4321",
  },
  webServer: {
    command: "npx wrangler dev --port 4321 --ip 127.0.0.1",
    url: "http://localhost:4321",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      // Do not send usage data, and do not ask about it.
      WRANGLER_SEND_METRICS: "false",
    },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
});
