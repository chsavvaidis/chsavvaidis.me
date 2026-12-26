import { expect, type Page } from "@playwright/test";

export const ALL_COMMANDS = ["help", "whoami", "experience", "skills", "education", "publications"];

/** Opens the site as a first-time visitor (no saved view), with the terminal ready to use. */
export async function openFresh(page: Page) {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await terminalReady(page);
}

/** Waits until the terminal's script has started. Before that, commands don't run. */
export async function terminalReady(page: Page) {
  // Astro removes the `ssr` attribute when it starts the script.
  await page.locator("astro-island:not([ssr])").waitFor({ state: "attached" });
}

export function prompt(page: Page) {
  return page.getByRole("textbox", { name: "Terminal command" });
}

/** The commands and answers above the prompt. */
export function log(page: Page) {
  return page.getByRole("region", { name: "Terminal output" });
}

export async function run(page: Page, ...commands: string[]) {
  const input = prompt(page);
  for (const command of commands) {
    await input.fill(command);
    await input.press("Enter");
  }
}

export interface LayoutReport {
  sideways: boolean;
  toggleCoversName: boolean;
  toggleOffScreen: boolean;
  textOffScreen: string[];
  iconsSplitFromLabel: string[];
}

/** Layout problems in the visible view: sideways scroll, clipped text, overlaps, split icons. */
export function layoutReport(page: Page): Promise<LayoutReport> {
  return page.evaluate(() => {
    const viewportWidth = document.documentElement.clientWidth;
    const classic = document.documentElement.dataset.view === "classic";
    const toggle = document.querySelector(".view-toggle")!.getBoundingClientRect();
    const name = document
      .querySelector(classic ? "#classic-view h1" : "#terminal-view .banner-name")!
      .getBoundingClientRect();

    const textOffScreen: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent?.trim()) continue;
      if (node.parentElement?.closest(".sr-only")) continue; // only for screen readers
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (rect.width && (rect.right > viewportWidth + 1 || rect.left < -1)) {
          textOffScreen.push(node.textContent.trim().slice(0, 40));
        }
      }
    }

    // Each contact icon must sit on the same line as the first line of its label.
    const iconsSplitFromLabel: string[] = [];
    for (const link of document.querySelectorAll<HTMLAnchorElement>(".contacts a")) {
      const icon = link.querySelector("svg");
      if (!icon || !link.getClientRects().length) continue;
      const labelWalker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
      });
      const text = labelWalker.nextNode();
      if (!text) continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      const firstLine = range.getClientRects()[0];
      const iconRect = icon.getBoundingClientRect();
      const middle = (iconRect.top + iconRect.bottom) / 2;
      if (firstLine && (middle < firstLine.top || middle > firstLine.bottom)) {
        iconsSplitFromLabel.push(link.textContent!.trim());
      }
    }

    return {
      sideways: document.documentElement.scrollWidth > viewportWidth,
      toggleCoversName: !(
        toggle.bottom <= name.top ||
        toggle.top >= name.bottom ||
        toggle.right <= name.left ||
        toggle.left >= name.right
      ),
      toggleOffScreen: toggle.left < 0 || toggle.right > viewportWidth,
      textOffScreen,
      iconsSplitFromLabel,
    };
  });
}

export const NO_PROBLEMS: LayoutReport = {
  sideways: false,
  toggleCoversName: false,
  toggleOffScreen: false,
  textOffScreen: [],
  iconsSplitFromLabel: [],
};

export function expectNoPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    // Safari doesn't know this viewport setting and says so. It has no effect there.
    if (message.text().includes("interactive-widget")) return;
    if (message.type() === "error") errors.push(message.text());
  });
  return () => expect(errors).toEqual([]);
}
