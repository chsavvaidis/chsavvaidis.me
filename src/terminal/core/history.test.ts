import { describe, expect, it } from "vitest";
import { newer, older } from "./history";

const history = ["help", "skills", "whoami"];

describe("older", () => {
  it("starts at the newest entry and stops at the oldest", () => {
    expect(older(history, null)).toBe(2);
    expect(older(history, 2)).toBe(1);
    expect(older(history, 0)).toBe(0);
  });

  it("stays null when there is no history", () => {
    expect(older([], null)).toBeNull();
  });
});

describe("newer", () => {
  it("moves towards the newest entry, then back to an empty prompt", () => {
    expect(newer(history, 0)).toBe(1);
    expect(newer(history, 2)).toBeNull();
  });

  it("stays null when not browsing", () => {
    expect(newer(history, null)).toBeNull();
  });
});
