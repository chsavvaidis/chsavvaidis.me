import { describe, expect, it } from "vitest";
import { keyToAction } from "./keys";

describe("keyToAction", () => {
  it.each([
    ["Enter", false, "submit"],
    ["Tab", false, "complete"],
    ["ArrowUp", false, "historyOlder"],
    ["ArrowDown", false, "historyNewer"],
    ["l", true, "clear"],
    ["L", true, "clear"],
    ["c", true, "cancel"],
  ])("maps %s (ctrl=%s) to %s", (key, ctrl, type) => {
    expect(keyToAction(key, ctrl)).toEqual({ type });
  });

  it("leaves other keys to the browser", () => {
    expect(keyToAction("a", false)).toBeNull();
    expect(keyToAction("v", true)).toBeNull();
  });
});
