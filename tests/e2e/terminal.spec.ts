import { expect, test } from "@playwright/test";
import { profile } from "../../src/data/profile";
import {
  ALL_COMMANDS,
  expectNoPageErrors,
  log,
  openFresh,
  prompt,
  run,
  terminalReady,
} from "./helpers";

test.beforeEach(async ({ page }) => {
  await openFresh(page);
});

test("opens in the terminal with the prompt focused", async ({ page }) => {
  await expect(page.locator("html")).toHaveAttribute("data-view", "terminal");
  await expect(prompt(page)).toBeFocused();
  await expect(log(page)).toContainText(profile.jobTitle);
  await expect(log(page)).toContainText('Type "help" to see the list of available commands.');
});

test("screen readers read the hint with the prompt", async ({ page }) => {
  await expect(prompt(page)).toHaveAccessibleDescription(
    'Type "help" to see the list of available commands.',
  );
});

test("every command prints its output without errors", async ({ page }) => {
  const noErrors = expectNoPageErrors(page);
  await run(page, ...ALL_COMMANDS);
  for (const command of ALL_COMMANDS) {
    await expect(log(page).locator(`[data-command="${command}"]`)).toHaveCount(1);
  }
  await expect(log(page)).toContainText("Available Commands:");
  noErrors();
});

test("help lists every command with a description", async ({ page }) => {
  await run(page, "help");
  const list = log(page).locator(".help-commands");
  await expect(list.locator("dt")).toHaveText([
    "whoami",
    "experience",
    "skills",
    "education",
    "publications",
    "clear",
    "help",
  ]);
  for (const description of await list.locator("dd").all()) {
    await expect(description).not.toBeEmpty();
  }
});

test("past commands are text and there is only one input", async ({ page }) => {
  await run(page, "help", "whoami");
  await expect(page.locator("#terminal-view input")).toHaveCount(1);
  await expect(log(page).locator(".prompt")).toHaveText(["~help", "~whoami"]);
});

test("unknown commands, including sudo, are reported as not found", async ({ page }) => {
  await run(page, "nope", "sudo whoami");
  await expect(log(page)).toContainText(
    'command not found: nope. Please enter "help" to see list of available commands.',
  );
  await expect(log(page)).toContainText("command not found: sudo.");
  await expect(page.locator("input[type=password]")).toHaveCount(0);
});

test("screen readers hear one short line after a command", async ({ page }) => {
  const status = page.getByRole("status");
  await expect(status).toBeEmpty();
  await run(page, "experience");
  await expect(status).toHaveText("experience: answer shown below");
  await run(page, "nope");
  await expect(status).toHaveText(
    'command not found: nope. Please enter "help" to see list of available commands.',
  );

  // Repeating a command replaces the element. The same text would otherwise stay silent.
  const said = await status.locator("span").elementHandle();
  await run(page, "nope");
  await expect.poll(() => said!.evaluate((element) => element.isConnected)).toBe(false);

  // Nothing else announces itself. In Chrome, screen readers mixed up the lines of an answer.
  await expect(page.locator("[aria-live], [role=log], [role=alert]")).toHaveCount(0);
});

test("input is lowercased and arguments are accepted", async ({ page }) => {
  await prompt(page).pressSequentially("HELP me");
  await expect(prompt(page)).toHaveValue("help me");
  await prompt(page).press("Enter");
  await expect(log(page).locator('[data-command="help"]')).toHaveCount(1);
});

test("a command typed while the page is loading is kept", async ({ page }) => {
  // Hold the terminal's script back until the command has been typed.
  let loadScript = () => {};
  const typed = new Promise<void>((resolve) => (loadScript = resolve));
  await page.route("**/_astro/*.js", async (route) => {
    await typed;
    await route.continue();
  });
  await page.reload({ waitUntil: "commit" });
  await prompt(page).pressSequentially("help");
  loadScript();

  await terminalReady(page);
  await expect(prompt(page)).toHaveValue("help");
  await prompt(page).press("Enter");
  await expect(log(page).locator('[data-command="help"]')).toHaveCount(1);
});

test("Tab completes command names", async ({ page }) => {
  await prompt(page).pressSequentially("exp");
  await prompt(page).press("Tab");
  await expect(prompt(page)).toHaveValue("experience");
  await expect(prompt(page)).toBeFocused();
});

test("Tab on an empty prompt moves focus on (keyboard users can leave)", async ({ page }) => {
  await prompt(page).press("Tab");
  await expect(prompt(page)).not.toBeFocused();
});

// Nothing to complete: the first is unknown, the second is already complete.
for (const command of ["foo", "help"]) {
  test(`Tab moves focus on after typing "${command}"`, async ({ page }) => {
    await prompt(page).fill(command);
    await prompt(page).press("Tab");
    await expect(prompt(page)).not.toBeFocused();
  });
}

test("Shift+Tab moves focus back and doesn't complete", async ({ page }) => {
  await prompt(page).fill("exp");
  await prompt(page).press("Shift+Tab");
  await expect(prompt(page)).not.toBeFocused();
  await expect(prompt(page)).toHaveValue("exp");
});

test("arrow keys walk through history, including unknown commands", async ({ page }) => {
  await run(page, "help", "foo", "skills");
  const input = prompt(page);
  for (const expected of ["skills", "foo", "help", "help"]) {
    await input.press("ArrowUp");
    await expect(input).toHaveValue(expected);
  }
  for (const expected of ["foo", "skills", ""]) {
    await input.press("ArrowDown");
    await expect(input).toHaveValue(expected);
  }
});

test("clear and Ctrl+L reset to the banner; Ctrl+C cancels the input", async ({ page }) => {
  await run(page, "help", "whoami", "clear");
  await expect(log(page).locator("> *")).toHaveCount(1);

  await run(page, "help");
  await prompt(page).press("Control+l");
  await expect(log(page).locator("> *")).toHaveCount(1);

  await prompt(page).pressSequentially("whoa");
  await prompt(page).press("Control+c");
  await expect(prompt(page)).toHaveValue("");
  await expect(log(page).locator(".prompt")).toHaveCount(1);
});

test("clicking empty space anywhere in the window focuses the prompt", async ({ page }) => {
  const { width, height } = page.viewportSize()!;
  for (const [x, y] of [
    [5, 5],
    [5, height - 5],
    [width - 20, height / 2], // the last 15px are kept for the scrollbar
    [width / 2, height - 5],
  ]) {
    await prompt(page).blur();
    await page.mouse.click(x, y);
    await expect(prompt(page), `after a click at ${x}, ${y}`).toBeFocused();
  }
});

test("a long answer starts at the top of the screen", async ({ page }) => {
  await run(page, "experience");
  const command = log(page).locator(".prompt").last();
  await expect.poll(async () => Math.abs((await command.boundingBox())!.y)).toBeLessThan(1);
  await expect(prompt(page)).not.toBeInViewport();
  await expect(prompt(page)).toBeFocused();

  // Clicking the answer doesn't move it, and the arrow keys bring the prompt back.
  await log(page).locator(".entry-title").first().click();
  await expect(prompt(page)).toBeFocused();
  await expect(prompt(page)).not.toBeInViewport();
  await prompt(page).press("ArrowUp");
  await expect(prompt(page)).toBeInViewport();
});

test("Space and Shift+Space scroll through a long answer", async ({ page }) => {
  await run(page, "experience");
  const before = await page.evaluate(() => window.scrollY);
  await prompt(page).press("Space");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
  const after = await page.evaluate(() => window.scrollY);
  await prompt(page).press("Shift+Space");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(after);
  await expect(prompt(page)).toHaveValue("");
  await expect(prompt(page)).not.toBeInViewport();
});

test("Page Down and Page Up scroll by a screen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // no smooth scrolling to wait for
  await run(page, "experience");
  const scrollY = () => page.evaluate(() => Math.round(window.scrollY));
  const start = await scrollY();

  await prompt(page).press("PageDown");
  await expect.poll(scrollY).toBeGreaterThan(start);
  expect(await scrollY()).toBeLessThan(start + page.viewportSize()!.height);
  await prompt(page).press("PageUp");
  await expect.poll(scrollY).toBe(start);
});

test("Ctrl+Page Down and Ctrl+Page Up still switch tabs", async ({ page }) => {
  for (const key of ["PageDown", "PageUp"]) {
    const leftToBrowser = await prompt(page).evaluate(
      (input, key) =>
        input.dispatchEvent(
          new KeyboardEvent("keydown", { key, ctrlKey: true, bubbles: true, cancelable: true }),
        ),
      key,
    );
    expect(leftToBrowser, key).toBe(true);
  }
});

test("after a short answer the prompt stays in view", async ({ page }) => {
  await run(page, "help", "whoami");
  await expect(prompt(page)).toBeInViewport();
});

test.describe("on a touch screen", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  // The phone's keyboard is open while the prompt has the focus.
  test("a long answer closes the keyboard, a short one doesn't", async ({ page }) => {
    await run(page, "help");
    await expect(prompt(page)).toBeFocused();
    await run(page, "experience");
    // Screen readers go on from the answer's heading.
    const heading = log(page).getByRole("heading", { name: "experience", level: 2 });
    await expect(heading).toBeFocused();
    await expect(heading).toBeInViewport();
  });

  // On a real phone, the closing keyboard would stop a smooth scroll halfway.
  test("a long answer jumps to the top at once", async ({ page }) => {
    // Where the answer is right after Enter, before an animation could move it.
    await page.evaluate(() => {
      window.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        const output = document.querySelector('[aria-label="Terminal output"]')!;
        const command = Array.from(output.querySelectorAll(".prompt")).at(-1)!;
        document.body.dataset.answerTop = String(command.getBoundingClientRect().top);
      });
    });
    await run(page, "experience");
    const top = await page.evaluate(() => Number(document.body.dataset.answerTop));
    expect(Math.abs(top)).toBeLessThan(1);
  });

  // A tablet with a keyboard: the focus is on the answer's heading, but typing still works.
  test("after a long answer, typing goes back to the prompt", async ({ page }) => {
    await run(page, "experience");
    const heading = log(page).getByRole("heading", { name: "experience", level: 2 });
    await expect(heading).toBeFocused();
    await page.keyboard.press("Space"); // scrolls the page, isn't typed
    await page.keyboard.type("skills");
    await expect(prompt(page)).toHaveValue("skills");
    await page.keyboard.press("Enter");
    await expect(log(page).locator('[data-command="skills"]')).toHaveCount(1);
  });

  test("tapping an answer keeps the keyboard closed", async ({ page }) => {
    await run(page, "experience");
    await prompt(page).blur();
    await log(page).locator(".entry-title").first().tap();
    await expect(prompt(page)).not.toBeFocused();
  });

  test("tapping beside a long answer keeps the keyboard closed", async ({ page }) => {
    await run(page, "experience");
    await expect(prompt(page)).not.toBeInViewport();
    await prompt(page).blur();
    await page.touchscreen.tap(5, 400);
    await expect(prompt(page)).not.toBeFocused();
  });

  test("tapping empty space opens the keyboard", async ({ page }) => {
    await prompt(page).blur();
    await page.touchscreen.tap(200, 800);
    await expect(prompt(page)).toBeFocused();
  });

  test("help leaves out the keys that phones don't have", async ({ page }) => {
    await run(page, "help");
    await expect(log(page)).toContainText("Available Commands:");
    await expect(log(page).getByText("[tab]")).toBeHidden();
  });
});
