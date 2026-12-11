import { readdirSync } from "node:fs";
import { expect, test, type Locator } from "@playwright/test";
import { education } from "../../src/data/education";
import { experience } from "../../src/data/experience";
import { doiUrl, publications } from "../../src/data/publications";
import { ALL_COMMANDS, openFresh, run } from "./helpers";

// Everything in src/data/ must reach visitors in all three places: the Classic view,
// the terminal and llms-full.txt. New data files are checked automatically.

const dataFolder = new URL("../../src/data/", import.meta.url);

test("the Classic view shows everything in src/data/", async ({ page }) => {
  await openFresh(page);
  await page.getByRole("button", { name: "Classic" }).click();
  expect(await missingFrom(await visibleIn(page.locator("#classic-view")))).toEqual([]);
});

test("the terminal shows everything in src/data/", async ({ page }) => {
  await openFresh(page);
  await run(page, ...ALL_COMMANDS);
  const log = page.getByRole("log");
  await expect(log.locator("[data-command]")).toHaveCount(ALL_COMMANDS.length);
  expect(await missingFrom(await visibleIn(log))).toEqual([]);
});

test("llms-full.txt contains everything in src/data/", async ({ request }) => {
  const text = await (await request.get("/llms-full.txt")).text();
  const missing = await missingFrom({ text, links: text });
  // Known gap: it doesn't link to the employers and the university yet.
  const orgLinks = [...education, ...experience].map((entry) => entry.orgUrl);
  expect(missing.filter((value) => !orgLinks.includes(value))).toEqual([]);
});

interface Content {
  text: string;
  links: string | string[];
}

/** What visitors can read and click in one part of the page. */
async function visibleIn(area: Locator): Promise<Content> {
  const links = await area
    .getByRole("link")
    .evaluateAll((all) => all.map((link) => link.getAttribute("href") ?? ""));
  return { text: await area.innerText(), links };
}

/** The values in src/data/ that the content leaves out. */
async function missingFrom({ text, links }: Content): Promise<string[]> {
  const data = await Promise.all(
    readdirSync(dataFolder).map((file) => import(new URL(file, dataFolder).href)),
  );
  const values = [...valuesIn(data), ...publications.map((pub) => doiUrl(pub.doi))];
  return values.filter((value) => !(value.startsWith("https://") ? links : text).includes(value));
}

/** Every text and number in the data, however deeply nested. */
function valuesIn(data: unknown): string[] {
  if (typeof data === "string" || typeof data === "number") return [String(data)];
  if (typeof data === "object" && data !== null) return Object.values(data).flatMap(valuesIn);
  return [];
}
