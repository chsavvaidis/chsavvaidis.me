// Regenerates public/og.png, the 1200×630 preview image shown when the site is
// shared on LinkedIn, Slack, etc. Run after changing your name, title or tagline:
//   npm run og
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { profile } from "../src/data/profile.ts";

const root = new URL("../", import.meta.url);
const font = await readFile(new URL("public/fonts/CascadiaCode.woff2", root));
const siteHost = "chsavvaidis.me";

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const html = `<!doctype html><html><head><style>
  @font-face { font-family: Cascadia; src: url(data:font/woff2;base64,${font.toString("base64")}) format("woff2"); }
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 0 96px;
    display: flex; flex-direction: column; justify-content: center;
    background: #0d1117; color: #dddddd; font-family: Cascadia, monospace; }
  .prompt { color: #22c55e; font-size: 34px; margin-bottom: 36px; }
  .prompt span { color: #93c5fd; }
  h1 { font-size: 68px; font-weight: 400; margin: 0 0 20px; }
  .title { font-size: 34px; color: #b7aac1; margin-bottom: 12px; }
  .tagline { font-size: 28px; color: #989898; }
  .host { position: absolute; bottom: 56px; left: 96px; font-size: 26px; color: #6e7681; }
</style></head><body>
  <div class="prompt">→ <span>~</span> whoami</div>
  <h1>${escape(profile.name)}</h1>
  <div class="title">${escape(profile.jobTitle)}</div>
  <div class="tagline">${escape(profile.tagline)}</div>
  <div class="host">${siteHost}</div>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL("public/og.png", root).pathname });
  console.log("Wrote public/og.png");
} finally {
  await browser.close();
}
