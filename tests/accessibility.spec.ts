import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * Automated accessibility checks (WCAG 2.2 A and AA) on the pages people use
 * most. Automated tools catch only some problems, so a person still checks
 * the site with a keyboard and a screen reader before launch.
 *
 * Add a path here when you add a page.
 */
const pages = [
  "/",
  "/gate-13/",
  "/gate-13/take-action/",
  "/plan-a-visit/",
  "/plan-a-visit/where-to-park/",
  "/projects/",
  "/projects/safer-crossings/",
  "/calendar/",
  "/resources/",
  "/about/",
  "/about/faq/",
  "/get-involved/",
  "/updates/",
  "/privacy/",
  "/accessibility/",
  "/es/",
  "/es/gate-13/",
  "/es/plan-a-visit/where-to-park/",
  "/es/about/",
];

for (const path of pages) {
  test(`no accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const summary = results.violations.map((violation) => ({
      rule: violation.id,
      help: violation.help,
      where: violation.nodes.map((node) => node.target.join(" ")).slice(0, 5),
    }));
    expect(summary).toEqual([]);
  });

  // A page must never need sideways scrolling, even on a small phone.
  test(`no sideways scrolling on ${path}`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("each language sets the right page language", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/es/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("the language switch keeps you on the same page", async ({ page }) => {
  await page.goto("/gate-13/");
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\/gate-13\/$/);
});

test("the skip link is the first thing a keyboard reaches", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to main content");
});
