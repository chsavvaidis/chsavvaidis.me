import { describe, expect, it } from "vitest";
import { createTerminalReducer, initialState } from "./reducer";
import type { Action, TerminalState } from "./types";

const reduce = createTerminalReducer(["help", "whoami", "experience", "clear"]);
const run = (actions: Action[], state: TerminalState = initialState) =>
  actions.reduce(reduce, state);
const type = (value: string): Action => ({ type: "change", value });
const submit: Action = { type: "submit" };

describe("terminalReducer", () => {
  it("starts with only the banner", () => {
    expect(initialState.lines).toEqual([{ kind: "banner" }]);
  });

  it("lowercases typed input", () => {
    expect(run([type("HeLp")]).input).toBe("help");
  });

  it("runs a known command with its arguments", () => {
    const state = run([type("help foo"), submit]);
    expect(state.lines.slice(1)).toEqual([
      { kind: "input", text: "help foo", ok: true },
      { kind: "output", command: "help", args: ["foo"] },
    ]);
    expect(state.input).toBe("");
    expect(state.history).toEqual(["help foo"]);
  });

  it("reports an unknown command and still records it in history", () => {
    const state = run([type("sudo whoami"), submit]);
    expect(state.lines.slice(1)).toEqual([
      { kind: "input", text: "sudo whoami", ok: false },
      { kind: "error", command: "sudo" },
    ]);
    expect(state.history).toEqual(["sudo whoami"]);
  });

  it("adds an empty prompt line for blank input without touching history", () => {
    const state = run([type("   "), submit]);
    expect(state.lines.slice(1)).toEqual([{ kind: "input", text: "", ok: true }]);
    expect(state.history).toEqual([]);
  });

  it("cancel (Ctrl+C) discards the input and adds an empty prompt line", () => {
    const state = run([type("whoa"), { type: "cancel" }]);
    expect(state.input).toBe("");
    expect(state.lines.slice(1)).toEqual([{ kind: "input", text: "", ok: true }]);
  });

  it("clear, by command or Ctrl+L, resets to the banner and keeps history", () => {
    const before = run([type("help"), submit]);
    for (const state of [run([type("clear"), submit], before), run([{ type: "clear" }], before)]) {
      expect(state.lines).toEqual([{ kind: "banner" }]);
      expect(state.input).toBe("");
    }
    expect(run([type("clear"), submit], before).history).toEqual(["help", "clear"]);
    expect(run([{ type: "clear" }], before).history).toEqual(["help"]);
  });

  it("completes the command name with Tab", () => {
    expect(run([type("exp"), { type: "complete" }]).input).toBe("experience");
  });

  it("browses history with the arrow keys", () => {
    const state = run([type("help"), submit, type("whoami"), submit]);
    const up1 = reduce(state, { type: "historyOlder" });
    expect(up1.input).toBe("whoami");
    const up2 = reduce(up1, { type: "historyOlder" });
    expect(up2.input).toBe("help");
    expect(reduce(up2, { type: "historyOlder" }).input).toBe("help");
    const down = reduce(up2, { type: "historyNewer" });
    expect(down.input).toBe("whoami");
    expect(reduce(down, { type: "historyNewer" })).toMatchObject({ input: "", historyIndex: null });
  });

  it("does nothing on arrow up with no history", () => {
    expect(reduce(initialState, { type: "historyOlder" })).toBe(initialState);
  });

  it("stops browsing history when the visitor types", () => {
    const state = run([type("help"), submit, { type: "historyOlder" }, type("help x")]);
    expect(state.historyIndex).toBeNull();
  });
});
