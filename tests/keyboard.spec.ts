import { expect, test } from "@playwright/test";

/**
 * Keyboard checks. Someone who cannot use a mouse or a touch screen must be
 * able to reach and use everything, and always see where they are.
 *
 * These tests press the Tab key through whole pages, so they catch a new
 * button or link that forgets its focus ring.
 */

const pages = [
  "/",
  "/gate-13/",
  "/gate-13/take-action/",
  "/plan-a-visit/where-to-park/",
  "/calendar/",
  "/resources/",
  "/es/",
];

for (const path of pages) {
  test(`every Tab stop on ${path} is visible, on screen and big enough`, async ({ page }) => {
    await page.goto(path);

    const problems: string[] = [];
    let stops = 0;

    for (let press = 0; press < 200; press += 1) {
      await page.keyboard.press("Tab");
      const stop = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        return {
          name:
            (element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 50) ||
            element.getAttribute("aria-label") ||
            element.tagName.toLowerCase(),
          ring: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2,
          onScreen:
            box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth,
          // Links inside a sentence are exempt from the size rule (WCAG 2.5.8).
          inline: style.display === "inline",
          width: Math.round(box.width),
          height: Math.round(box.height),
        };
      });

      // Focus has left the page: we have been through everything.
      if (!stop) break;
      stops += 1;

      if (!stop.ring) problems.push(`no focus ring: "${stop.name}"`);
      if (!stop.onScreen) problems.push(`off screen when focused: "${stop.name}"`);
      if (!stop.inline && (stop.width < 24 || stop.height < 24)) {
        problems.push(`smaller than 24 by 24: "${stop.name}" (${stop.width} by ${stop.height})`);
      }
    }

    expect(stops).toBeGreaterThan(5);
    expect(problems).toEqual([]);
  });
}

test("the skip link jumps past the menu to the page itself", async ({ page }) => {
  await page.goto("/gate-13/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to main content");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  // The next Tab lands inside the page, not back in the header.
  await page.keyboard.press("Tab");
  const insideMain = await page.evaluate(() =>
    Boolean(document.activeElement?.closest("main")),
  );
  expect(insideMain).toBe(true);
});

test("the phone menu opens and closes from the keyboard", async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) >= 1024, "The menu button only exists on narrow screens.");

  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await button.focus();
  await expect(button).toHaveAttribute("aria-expanded", "false");

  // While the menu is closed it is hidden, so its links cannot be reached by Tab.
  const menu = page.getByRole("navigation", { name: "Main menu" });
  await expect(menu).toHaveCount(0);

  await page.keyboard.press("Enter");
  const open = page.getByRole("button", { name: "Close" });
  await expect(open).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("link", { name: "Calendar" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
});

test("the email on Take action can be changed and opened from the keyboard", async ({ page }) => {
  await page.goto("/gate-13/take-action/");
  const send = page.getByRole("link", { name: "Open in my email app" });
  await expect(send).toHaveAttribute("href", /council@co\.whatcom\.wa\.us/);

  // Untick the first recipient with the space bar.
  const first = page.getByRole("checkbox").first();
  await first.focus();
  await page.keyboard.press("Space");
  await expect(first).not.toBeChecked();
  await expect(send).not.toHaveAttribute("href", /council@co\.whatcom\.wa\.us/);

  // Type a name into the message.
  const message = page.getByRole("textbox", { name: /Your message/ });
  await message.focus();
  await page.keyboard.press("ControlOrMeta+End");
  await page.keyboard.type("\nSigned from the keyboard");
  await expect(send).toHaveAttribute("href", /Signed%20from%20the%20keyboard/);
});

test("a question on Resources opens from the keyboard", async ({ page }) => {
  await page.goto("/resources/");
  const question = page.locator("details summary").first();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await expect(page.locator("details").first().getByRole("link").first()).toBeVisible();
});
