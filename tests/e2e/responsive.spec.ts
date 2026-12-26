import { expect, test } from "@playwright/test";
import { ALL_COMMANDS, NO_PROBLEMS, layoutReport, log, openFresh, run } from "./helpers";

// [name, width, height, device pixel ratio, mobile/touch]
const screens: [string, number, number, number, boolean][] = [
  ["Galaxy Fold folded", 280, 653, 3, true],
  ["small phone", 320, 568, 2, true],
  ["Pixel Fold folded", 360, 800, 3, true],
  ["iPhone 15", 390, 844, 3, true],
  ["Pixel 9 Pro", 410, 914, 3, true],
  ["Pixel 8", 412, 915, 2.625, true],
  ["Pixel 8 Pro", 448, 998, 3, true],
  ["Pixel large font", 330, 732, 3.3, true],
  ["small tablet", 600, 960, 2, true],
  ["below sm breakpoint", 639, 800, 1, false],
  ["sm breakpoint", 640, 800, 1, false],
  ["iPhone SE landscape", 667, 375, 2, true],
  ["Pixel 9 Pro Fold unfolded", 674, 800, 3, true],
  ["tablet", 768, 1024, 2, true],
  ["iPad Air", 820, 1180, 2, true],
  ["Pixel Fold unfolded", 841, 701, 2.625, true],
  ["Pixel 8 landscape", 915, 412, 2.625, true],
  ["iPad Pro", 1024, 1366, 2, true],
  ["iPad Air landscape", 1180, 820, 2, true],
  ["laptop", 1280, 720, 1, false],
  ["laptop", 1366, 768, 1, false],
  ["desktop", 1920, 1080, 1, false],
  ["QHD", 2560, 1440, 1, false],
  ["ultrawide", 3440, 1440, 1, false],
  ["1920 at 400% zoom", 480, 270, 4, false],
];

for (const [name, width, height, deviceScaleFactor, mobile] of screens) {
  test.describe(`${name} ${width}x${height}`, () => {
    test.use({
      viewport: { width, height },
      deviceScaleFactor,
      isMobile: mobile,
      hasTouch: mobile,
    });

    test("both views fit the screen", async ({ page }) => {
      await openFresh(page);
      expect(await layoutReport(page), "terminal, banner").toEqual(NO_PROBLEMS);
      await run(page, ...ALL_COMMANDS);
      expect(await layoutReport(page), "terminal, all commands").toEqual(NO_PROBLEMS);

      await page.getByRole("button", { name: "Classic" }).click();
      await page.evaluate(() => scrollTo(0, 0));
      expect(await layoutReport(page), "classic").toEqual(NO_PROBLEMS);
    });
  });
}

test("contact icons stay next to their labels at every width", async ({ page }) => {
  await openFresh(page);
  await run(page, "whoami");
  const failures: string[] = [];
  for (const view of ["Terminal", "Classic"]) {
    await page.getByRole("button", { name: view }).click();
    for (let width = 280; width <= 1100; width += 5) {
      await page.setViewportSize({ width, height: 900 });
      const report = await layoutReport(page);
      if (report.sideways || report.iconsSplitFromLabel.length) {
        failures.push(`${view} ${width}px: ${JSON.stringify(report)}`);
      }
    }
  }
  expect(failures).toEqual([]);
});

test.describe("touch", () => {
  test.use({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });

  test("toggle buttons have a touch target at least 40px tall", async ({ page }) => {
    await openFresh(page);
    const height = await page.getByRole("button", { name: "Classic" }).evaluate((button) => {
      const box = button.getBoundingClientRect();
      const after = getComputedStyle(button, "::after");
      return box.height - parseFloat(after.top) - parseFloat(after.bottom);
    });
    expect(height).toBeGreaterThanOrEqual(40);
  });

  test("the terminal's contact links are at least 24px apart", async ({ page }) => {
    await openFresh(page);
    await run(page, "whoami"); // shows them again, below the ones in the banner
    const tops = await log(page)
      .locator(".contacts a")
      .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top));
    const rows = [...new Set(tops)];
    const gaps = rows.slice(1).map((top, i) => top - rows[i]);
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(24);
  });

  test("the Classic section links are at least 44px tall", async ({ page }) => {
    await openFresh(page);
    await page.getByRole("button", { name: "Classic" }).click();
    const heights = await page
      .locator(".section-links a")
      .evaluateAll((all) => all.map((link) => link.getBoundingClientRect().height));
    expect(heights.length).toBeGreaterThan(0);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  test("the mobile keyboard does not autocorrect commands", async ({ page }) => {
    await openFresh(page);
    const input = page.getByRole("textbox", { name: "Terminal command" });
    await expect(input).toHaveAttribute("autocapitalize", "off");
    await expect(input).toHaveAttribute("autocorrect", "off");
    await expect(input).toHaveAttribute("spellcheck", "false");
    await expect(input).toHaveAttribute("enterkeyhint", "go");
  });
});

test("all text grows with the browser's font size", async ({ page }) => {
  await openFresh(page);
  await run(page, ...ALL_COMMANDS, "nope");
  for (const view of ["Terminal", "Classic"]) {
    await page.getByRole("button", { name: view }).click();
    const didNotGrow = await page.evaluate(() => {
      const root = document.documentElement;
      const texts = Array.from(document.querySelectorAll("body *")).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          Array.from(element.childNodes).some(
            (node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim(),
          ),
      );
      const sizes = () => texts.map((element) => parseFloat(getComputedStyle(element).fontSize));
      const normal = sizes();
      root.style.fontSize = "24px"; // "very large" in the browser's settings; the default is 16px
      const large = sizes();
      root.style.fontSize = "";
      return texts
        .filter((_, i) => Math.abs(large[i] - normal[i] * 1.5) > 0.1)
        .map((element) => element.textContent!.trim());
    });
    expect(didNotGrow, view).toEqual([]);
  }
});
