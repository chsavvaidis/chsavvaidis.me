import { expect, test } from "@playwright/test";
import { ALL_COMMANDS, expectNoPageErrors, openFresh, prompt, run, terminalReady } from "./helpers";

const log = (page: import("@playwright/test").Page) => page.getByRole("log");

test.beforeEach(async ({ page }) => {
  await openFresh(page);
});

test("opens in the terminal with the prompt focused", async ({ page }) => {
  await expect(page.locator("html")).toHaveAttribute("data-view", "terminal");
  await expect(prompt(page)).toBeFocused();
  await expect(log(page)).toContainText("Type 'help' to see the list of available commands.");
});

test("every command prints its output without errors", async ({ page }) => {
  const noErrors = expectNoPageErrors(page);
  await run(page, ...ALL_COMMANDS);
  for (const command of ALL_COMMANDS) {
    await expect(log(page).locator(`[data-command="${command}"]`)).toHaveCount(1);
  }
  await expect(log(page)).toContainText("Available Commands:");
  await expect(log(page)).toContainText("Software Engineer - Digital Identity");
  await expect(log(page)).toContainText("Programming & Scripting Languages");
  await expect(log(page)).toContainText("Bachelor's in Applied Informatics");
  await expect(log(page)).toContainText("doi: 10.1109/WF-IoT54382.2022.10152066");
  noErrors();
});

test("past commands are text and there is only one input", async ({ page }) => {
  await run(page, "help", "whoami");
  await expect(page.locator("#terminal-view input")).toHaveCount(1);
  await expect(log(page).locator(".prompt")).toHaveText(["~help", "~whoami"]);
});

test("unknown commands, including sudo, are reported as not found", async ({ page }) => {
  await run(page, "nope", "sudo whoami");
  await expect(log(page)).toContainText(
    "command not found: nope. Please enter 'help' to see list of available commands.",
  );
  await expect(log(page)).toContainText("command not found: sudo.");
  await expect(page.locator("input[type=password]")).toHaveCount(0);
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

test("clicking empty terminal space focuses the prompt", async ({ page }) => {
  await run(page, "help");
  await prompt(page).blur();
  await page.locator(".term").click({ position: { x: 5, y: 5 } });
  await expect(prompt(page)).toBeFocused();
});
