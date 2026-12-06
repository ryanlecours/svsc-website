import { expect, test } from "@playwright/test";

/**
 * Checks on how the site is served, as set in wrangler.jsonc and
 * public/_headers. These run once, at desktop size.
 */
test.beforeEach(({ viewport }) => {
  test.skip((viewport?.width ?? 0) < 1024, "Hosting behavior does not depend on screen size.");
});

test("an address that does not exist shows our own 404 page", async ({ request }) => {
  const response = await request.get("/this-page-does-not-exist/");
  expect(response.status()).toBe(404);
  expect(await response.text()).toContain("This trail does not go through");
});

test("an address without its final slash is sent on to the one with it", async ({ request }) => {
  const response = await request.get("/gate-13", { maxRedirects: 0 });
  expect([301, 302, 307, 308]).toContain(response.status());
  expect(response.headers()["location"]).toBe("/gate-13/");
});

test("pages are sent with the security headers from public/_headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("the settings file itself is never served", async ({ request }) => {
  expect((await request.get("/_headers")).status()).toBe(404);
});

test("feeds are served as files", async ({ request }) => {
  for (const path of ["/calendar.ics", "/feed.xml", "/sitemap.xml", "/robots.txt"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("the editor page is served and kept out of search engines", async ({ request }) => {
  const response = await request.get("/admin/");
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain('name="robots" content="noindex, nofollow"');
  expect((await request.get("/admin/config.yml")).status()).toBe(200);
});

test("editor sign-in refuses a return from GitHub that it did not start", async ({ request }) => {
  // worker/index.ts. Without the cookie set at the start of sign-in, no code
  // is ever traded for a token.
  const response = await request.get("/oauth/callback?code=made-up&state=made-up");
  expect(response.status()).toBe(400);
  const text = await response.text();
  expect(text).toContain("authorization:github:error");
  expect(text).not.toContain("token");
});
