import { expect, test } from "@playwright/test";
import { education } from "../../src/data/education";
import { profile } from "../../src/data/profile";
import { publications } from "../../src/data/publications";
import { skills } from "../../src/data/skills";

const SITE = "https://chsavvaidis.me/";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the HTML already contains all the content", async ({ page }) => {
    await page.goto("/");
    for (const text of [
      profile.name,
      profile.jobTitle,
      skills[0].value,
      education[0].degree,
      publications[0].title,
      'Type "help" to see the list of available commands.',
    ]) {
      await expect(page.locator("body")).toContainText(text);
    }
  });

  test("visitors see the Classic view, without the switch", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#classic-view")).toBeVisible();
    await expect(page.locator("#terminal-view")).toBeHidden();
    await expect(page.locator(".view-toggle")).toBeHidden();
  });
});

test("head has title, description, canonical and preview tags", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(`${profile.name} · ${profile.jobTitle}`);
  const meta = (selector: string) => page.locator(selector).getAttribute("content");
  const [firstSentence] = profile.whoami.split(". ");
  expect(await meta('meta[name="description"]')).toBe(`${firstSentence}.`);
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(SITE);
  expect(await meta('meta[property="og:image"]')).toBe(`${SITE}og.png`);
  expect(await meta('meta[name="twitter:card"]')).toBe("summary_large_image");
});

test("head points to llms.txt and the Markdown version of the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="describedby"]')).toHaveAttribute("href", "/llms.txt");
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute(
    "href",
    "/llms-full.txt",
  );
});

test("structured data is valid JSON with the person and publications", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const graph = JSON.parse(json!)["@graph"] as { "@type": string; name?: string }[];
  expect(graph.find((node) => node["@type"] === "Person")?.name).toBe(profile.name);
  expect(graph.filter((node) => node["@type"] === "ScholarlyArticle")).toHaveLength(
    publications.length,
  );
});

test("there is a PNG icon, since Google doesn't list SVG", async ({ page, request }) => {
  await page.goto("/");
  const icon = page.locator('link[rel="icon"][type="image/png"]');
  await expect(icon).toHaveCount(1);
  const response = await request.get((await icon.getAttribute("href"))!);
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("text shows before the font has loaded", async ({ page }) => {
  await page.goto("/");
  const display = await page.evaluate(() => Array.from(document.fonts, (font) => font.display));
  expect(display).toEqual(["swap"]);
});

test("an address that doesn't exist shows a page with a link home", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle(`Page not found · ${profile.name}`);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveTitle(`${profile.name} · ${profile.jobTitle}`);
});

test("robots.txt, sitemap, llms.txt, llms-full.txt and og.png are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain(`Sitemap: ${SITE}sitemap-index.xml`);

  const index = await request.get("/sitemap-index.xml");
  expect(index.ok()).toBe(true);
  expect(await index.text()).toContain(`${SITE}sitemap-0.xml`);
  const sitemap = await request.get("/sitemap-0.xml");
  expect(await sitemap.text()).toContain(`<loc>${SITE}</loc>`);

  for (const path of ["/llms.txt", "/llms-full.txt"]) {
    const llms = await request.get(path);
    expect(llms.headers()["content-type"]).toContain("text/plain");
    expect((await llms.text()).split("\n")[0]).toBe(`# ${profile.name}`);
  }

  const og = await request.get("/og.png");
  expect(og.headers()["content-type"]).toBe("image/png");
});
