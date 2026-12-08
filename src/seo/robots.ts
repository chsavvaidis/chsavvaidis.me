/** robots.txt: every crawler is welcome, including search engines and AI/LLM crawlers. */
export function buildRobotsTxt(siteUrl: string): string {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${new URL("sitemap-index.xml", siteUrl).href}`,
    "",
  ].join("\n");
}
