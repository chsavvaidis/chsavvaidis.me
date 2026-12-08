import { describe, expect, it } from "vitest";
import { parseInput } from "./parse";

describe("parseInput", () => {
  it("splits the name and arguments", () => {
    expect(parseInput("help foo bar")).toEqual({ name: "help", args: ["foo", "bar"] });
  });

  it("ignores leading, trailing and repeated whitespace", () => {
    expect(parseInput("  skills   a  ")).toEqual({ name: "skills", args: ["a"] });
  });

  it("returns an empty name for blank input", () => {
    expect(parseInput("")).toEqual({ name: "", args: [] });
    expect(parseInput("   ")).toEqual({ name: "", args: [] });
  });
});
