import { describe, expect, it } from "vitest";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { paperLink, publications } from "../data/publications";
import { skills } from "../data/skills";
import { buildLlmsFullTxt, buildLlmsTxt } from "./llms";

const site = "https://example.com/";

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt(site);
  const lines = text.split("\n");

  it("follows the llms.txt layout: H1, summary quote, then H2 link lists", () => {
    expect(lines[0]).toBe(`# ${profile.name}`);
    expect(lines[2]).toBe(`> ${profile.jobTitle}. ${profile.tagline}.`);
    expect(lines.filter((line) => line.startsWith("# "))).toHaveLength(1);
    expect(lines.filter((line) => line.startsWith("### "))).toHaveLength(0);
    const afterFirstSection = lines.slice(lines.indexOf("## Profile"));
    for (const line of afterFirstSection) {
      expect(line === "" || line.startsWith("## ") || /^- \[[^\]]+\]\([^)]+\)/.test(line)).toBe(
        true,
      );
    }
  });

  it("links to the full profile, the site and the contact links", () => {
    expect(text).toContain(`(${site}llms-full.txt)`);
    expect(text).toContain(`[Website](${site})`);
    expect(text).toContain(`(${profile.github.url})`);
    expect(text).toContain(`(${profile.linkedin.url})`);
    expect(text).toContain(`(mailto:${profile.email})`);
  });

  it("links every publication to its DOI or its own page", () => {
    for (const pub of publications)
      expect(text).toContain(`[${pub.title}](${paperLink(pub).href})`);
  });
});

describe("buildLlmsFullTxt", () => {
  const text = buildLlmsFullTxt(site);

  it("starts with the name as the title and a summary line", () => {
    const [title, , summary] = text.split("\n");
    expect(title).toBe(`# ${profile.name}`);
    expect(summary).toBe(`> ${profile.jobTitle}. ${profile.tagline}.`);
  });

  it("includes every job, skill and publication", () => {
    for (const job of experience)
      expect(text).toContain(`### ${job.title}, [${job.org}](${job.orgUrl})`);
    for (const skill of skills) expect(text).toContain(`- ${skill.label}: ${skill.value}`);
    for (const pub of publications) expect(text).toContain(paperLink(pub).href);
  });

  it("has the sections in order and ends with a newline", () => {
    const order = ["## Contact", "## Experience", "## Skills", "## Education", "## Publications"];
    const positions = order.map((heading) => text.indexOf(heading));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(text.endsWith("\n")).toBe(true);
  });
});
