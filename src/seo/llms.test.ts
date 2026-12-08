import { describe, expect, it } from "vitest";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { publications } from "../data/publications";
import { skills } from "../data/skills";
import { buildLlmsTxt } from "./llms";

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt("https://example.com/");

  it("starts with the name as the title and a summary line", () => {
    const [title, , summary] = text.split("\n");
    expect(title).toBe(`# ${profile.name}`);
    expect(summary).toBe(`> ${profile.jobTitle}. ${profile.tagline}.`);
  });

  it("includes the website and contact links", () => {
    expect(text).toContain("- Website: https://example.com/");
    expect(text).toContain(`- Email: ${profile.email}`);
    expect(text).toContain(profile.github.url);
    expect(text).toContain(profile.linkedin.url);
  });

  it("includes every job, skill and publication", () => {
    for (const job of experience) expect(text).toContain(`### ${job.title}, ${job.org}`);
    for (const skill of skills) expect(text).toContain(`- ${skill.label}: ${skill.value}`);
    for (const pub of publications) expect(text).toContain(`https://doi.org/${pub.doi}`);
  });

  it("has the sections in order and ends with a newline", () => {
    const order = ["## Contact", "## Experience", "## Skills", "## Education", "## Publications"];
    const positions = order.map((heading) => text.indexOf(heading));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(text.endsWith("\n")).toBe(true);
  });
});
