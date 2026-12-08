import { describe, expect, it } from "vitest";
import { buildRobotsTxt } from "./robots";

describe("buildRobotsTxt", () => {
  it("allows all crawlers and points to the sitemap on the given site", () => {
    expect(buildRobotsTxt("https://example.com/")).toBe(
      "User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap-index.xml\n",
    );
  });
});
