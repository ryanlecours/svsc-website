import { expect, test } from "@playwright/test";

/** The parking guide must print on one sheet, in both languages. */
for (const path of ["/plan-a-visit/where-to-park/", "/es/plan-a-visit/where-to-park/"]) {
  for (const format of ["Letter", "A4"] as const) {
    test(`the parking guide at ${path} prints on one ${format} page`, async ({ page, viewport }) => {
      test.skip((viewport?.width ?? 0) < 1024, "Printing is checked once, at desktop size.");

      await page.goto(path);
      const pdf = await page.pdf({ format, printBackground: true });
      const sheets = pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? [];
      expect(sheets).toHaveLength(1);
    });
  }
}

test("the printed parking guide shows the table and hides the website's menu", async ({ page }) => {
  await page.goto("/plan-a-visit/where-to-park/");
  await expect(page.locator(".print-guide")).toBeHidden();

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".print-guide")).toBeVisible();
  await expect(page.locator(".print-guide table")).toBeVisible();
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.getByRole("img", { name: "QR code that opens this page" })).toBeVisible();
});

/** Every page must point at a share image that really exists. */
for (const path of ["/", "/gate-13/", "/plan-a-visit/where-to-park/", "/es/", "/es/gate-13/"]) {
  test(`the share image for ${path} exists`, async ({ page, request }) => {
    await page.goto(path);
    const address = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(address).toBeTruthy();

    const response = await request.get(new URL(address!).pathname);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  });
}
