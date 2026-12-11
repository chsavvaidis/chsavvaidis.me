import { expect, test } from "@playwright/test";

const SITE = "https://chsavvaidis.me/";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the HTML already contains all the content", async ({ page }) => {
    await page.goto("/");
    const html = await page.content();
    for (const text of [
      "Charalampos Savvaidis",
      "Software Engineer - Digital Identity",
      "Kotlin, Go, Bash",
      "Bachelor's in Applied Informatics",
      "10.1109/WF-IoT54382.2022.10152066",
      "Type 'help' to see the list of available commands.",
    ]) {
      expect(html).toContain(text);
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
  await expect(page).toHaveTitle(/^Charalampos Savvaidis · /);
  const meta = (selector: string) => page.locator(selector).getAttribute("content");
  expect(await meta('meta[name="description"]')).toMatch(/^I’m a Software Engineer/);
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(SITE);
  expect(await meta('meta[property="og:image"]')).toBe(`${SITE}og.png`);
  expect(await meta('meta[name="twitter:card"]')).toBe("summary_large_image");
});

test("structured data is valid JSON with the person and publications", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const graph = JSON.parse(json!)["@graph"] as { "@type": string; name?: string }[];
  expect(graph.find((node) => node["@type"] === "Person")?.name).toBe("Charalampos Savvaidis");
  expect(graph.filter((node) => node["@type"] === "ScholarlyArticle")).toHaveLength(4);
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
    expect(await llms.text()).toMatch(/^# Charalampos Savvaidis\n/);
  }

  const og = await request.get("/og.png");
  expect(og.headers()["content-type"]).toBe("image/png");
});
