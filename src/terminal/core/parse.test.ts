import { describe, expect, it } from "vitest";
import { commandName } from "./parse";

describe("commandName", () => {
  it("returns the first word and ignores the rest", () => {
    expect(commandName("help foo bar")).toBe("help");
  });

  it("ignores leading, trailing and repeated whitespace", () => {
    expect(commandName("  skills   a  ")).toBe("skills");
  });

  it("returns an empty string for blank input", () => {
    expect(commandName("")).toBe("");
    expect(commandName("   ")).toBe("");
  });
});
