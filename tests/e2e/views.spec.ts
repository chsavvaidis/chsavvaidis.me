import { expect, test } from "@playwright/test";
import { education } from "../../src/data/education";
import { experience } from "../../src/data/experience";
import { profile } from "../../src/data/profile";
import { publications } from "../../src/data/publications";
import { expectNoPageErrors, openFresh, prompt, run } from "./helpers";

test("the toggle switches views and the choice is remembered", async ({ page }) => {
  await openFresh(page);
  const classic = page.getByRole("button", { name: "Classic" });
  const terminal = page.getByRole("button", { name: "Terminal" });
  await expect(terminal).toHaveAttribute("aria-pressed", "true");

  await classic.click();
  await expect(page.locator("html")).toHaveAttribute("data-view", "classic");
  await expect(classic).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#classic-view")).toBeVisible();
  await expect(page.locator("#terminal-view")).toBeHidden();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-view", "classic");
  await expect(classic).toHaveAttribute("aria-pressed", "true");

  await terminal.click();
  await expect(page.locator("#terminal-view")).toBeVisible();
  await expect(prompt(page)).toBeFocused();
});

test("the view is saved only when someone clicks the switch", async ({ page }) => {
  const savedView = () => page.evaluate(() => localStorage.getItem("view"));
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Terminal" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(await savedView()).toBeNull();

  await page.getByRole("button", { name: "Classic" }).click();
  expect(await savedView()).toBe("classic");
});

test("the switch works when the browser blocks storage", async ({ page }) => {
  const noErrors = expectNoPageErrors(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage is blocked", "SecurityError");
      },
    });
  });
  await page.goto("/");
  const classic = page.getByRole("button", { name: "Classic" });
  const terminal = page.getByRole("button", { name: "Terminal" });
  await expect(terminal).toHaveAttribute("aria-pressed", "true");

  await classic.click();
  await expect(page.locator("#classic-view")).toBeVisible();
  await expect(classic).toHaveAttribute("aria-pressed", "true");
  await expect(terminal).toHaveAttribute("aria-pressed", "false");
  noErrors();
});

test("a link to a section opens the Classic view at that section", async ({ page }) => {
  await page.goto("/#publications");
  await expect(page.locator("html")).toHaveAttribute("data-view", "classic");
  await expect(page.getByRole("heading", { name: "Publications" })).toBeInViewport();
});

test("switching to the terminal from a section lasts after a reload", async ({ page }) => {
  await page.goto("/#publications");
  await page.getByRole("button", { name: "Terminal" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-view", "terminal");
});

test("the Classic view shows every section with its links", async ({ page }) => {
  await openFresh(page);
  await page.getByRole("button", { name: "Classic" }).click();
  const view = page.locator("#classic-view");
  await expect(view.getByText(profile.jobTitle, { exact: true }).first()).toBeVisible();
  for (const [title, id] of [
    ["whoami", "about"],
    ["experience", "experience"],
    ["skills", "skills"],
    ["education", "education"],
    ["publications", "publications"],
  ]) {
    await expect(view.getByRole("heading", { level: 2, name: title, exact: true })).toBeVisible();
    await expect(view.getByRole("link", { name: title, exact: true })).toHaveAttribute(
      "href",
      `#${id}`,
    );
  }
  await expect(view.getByRole("link", { name: profile.email })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  await expect(view.locator("a.doi")).toHaveCount(publications.length);
});

test("the GitHub and LinkedIn links say where they go, in both views", async ({ page }) => {
  await openFresh(page);
  for (const view of ["Terminal", "Classic"]) {
    await page.getByRole("button", { name: view }).click();
    const github = page.getByRole("link", { name: `GitHub: ${profile.github.label}` });
    const linkedin = page.getByRole("link", { name: `LinkedIn: ${profile.linkedin.label}` });
    await expect(github).toHaveAttribute("href", profile.github.url);
    await expect(linkedin).toHaveAttribute("href", profile.linkedin.url);
  }
});

test("both views have the same headings, in one main area", async ({ page }) => {
  await openFresh(page);
  await run(page, "whoami", "experience", "skills", "education", "publications");
  for (const view of ["Terminal", "Classic"]) {
    await page.getByRole("button", { name: view }).click();
    await expect(page.getByRole("main")).toHaveCount(1);
    const headings = await page
      .getByRole("main")
      .getByRole("heading")
      .evaluateAll((all) => all.map(({ tagName, textContent }) => `${tagName} ${textContent}`));
    expect(headings, view).toEqual([
      `H1 ${profile.name}`,
      "H2 whoami",
      "H2 experience",
      ...experience.map((job) => `H3 ${job.title}`),
      "H2 skills",
      "H2 education",
      ...education.map((entry) => `H3 ${entry.degree}`),
      "H2 publications",
    ]);
  }
});

test("errors and empty lines in the terminal aren't headings", async ({ page }) => {
  await openFresh(page);
  await run(page, "nope", "");
  await expect(page.getByRole("heading")).toHaveText([profile.name]);
});

test("the toggle lines up with the Classic text column on wide screens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openFresh(page);
  await page.getByRole("button", { name: "Classic" }).click();
  const toggle = await page.locator(".view-toggle").boundingBox();
  const column = await page.locator(".classic nav").boundingBox();
  expect(Math.abs(toggle!.x + toggle!.width - (column!.x + column!.width))).toBeLessThanOrEqual(1);
});

test("the name and the toggle stay in place when the view changes", async ({ page }) => {
  for (const width of [390, 768, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    await openFresh(page);
    const terminal = [
      await page.locator("#terminal-view h1").boundingBox(),
      await page.locator(".view-toggle").boundingBox(),
    ];
    await page.getByRole("button", { name: "Classic" }).click();
    const classic = [
      await page.locator("#classic-view h1").boundingBox(),
      await page.locator(".view-toggle").boundingBox(),
    ];
    expect(classic, `${width}px wide`).toEqual(terminal);
  }
});

test("going back to the terminal after a long answer doesn't move the page", async ({ page }) => {
  await openFresh(page);
  await run(page, "experience");
  await page.getByRole("button", { name: "Classic" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("button", { name: "Terminal" }).click();
  await expect(prompt(page)).toBeFocused();
  await expect(page.locator(".view-toggle")).toBeInViewport();
});
