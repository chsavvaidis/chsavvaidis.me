import { describe, expect, it } from "vitest";
import { completeCommand } from "./complete";

const names = ["help", "whoami", "experience", "education", "clear"];

describe("completeCommand", () => {
  it("completes a unique prefix", () => {
    expect(completeCommand("exp", names)).toBe("experience");
    expect(completeCommand("w", names)).toBe("whoami");
  });

  it("picks the first match in registry order", () => {
    expect(completeCommand("e", names)).toBe("experience");
  });

  it("leaves the input unchanged when nothing matches or input is blank", () => {
    expect(completeCommand("xyz", names)).toBe("xyz");
    expect(completeCommand("", names)).toBe("");
  });
});
