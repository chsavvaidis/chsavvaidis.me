import { describe, expect, it } from "vitest";
import { statusMessage } from "./messages";
import { createTerminalReducer, initialState } from "./reducer";

const reduce = createTerminalReducer(["help", "clear"]);
const linesAfter = (...commands: string[]) =>
  commands.reduce(
    (state, value) => reduce(reduce(state, { type: "change", value }), { type: "submit" }),
    initialState,
  ).lines;

describe("statusMessage", () => {
  it("names the command that has an answer, without its arguments", () => {
    expect(statusMessage(linesAfter("help"))).toBe("help: answer shown below");
    expect(statusMessage(linesAfter("help me"))).toBe("help: answer shown below");
  });

  it("is the error message for an unknown command", () => {
    expect(statusMessage(linesAfter("help", "nope"))).toBe(
      'command not found: nope. Please enter "help" to see list of available commands.',
    );
  });

  it("is empty when there is no answer", () => {
    expect(statusMessage(linesAfter())).toBe("");
    expect(statusMessage(linesAfter("help", ""))).toBe("");
    expect(statusMessage(linesAfter("help", "clear"))).toBe("");
  });
});
