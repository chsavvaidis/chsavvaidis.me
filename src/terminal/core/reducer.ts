import { completeCommand } from "./complete";
import { newer, older } from "./history";
import { parseInput } from "./parse";
import type { Action, Line, TerminalState } from "./types";

/** The command that resets the scrollback. Handled here rather than rendered as output. */
export const CLEAR_COMMAND = "clear";

export const initialState: TerminalState = {
  lines: [{ kind: "banner" }],
  input: "",
  history: [],
  historyIndex: null,
};

/** Creates the terminal's state transition function for a fixed list of command names. */
export function createTerminalReducer(commandNames: readonly string[]) {
  const known = new Set(commandNames);

  return function terminalReducer(state: TerminalState, action: Action): TerminalState {
    switch (action.type) {
      case "change":
        return { ...state, input: action.value.toLowerCase(), historyIndex: null };

      case "submit":
        return submit(state, known);

      case "cancel":
        return {
          ...state,
          lines: [...state.lines, { kind: "input", text: "", ok: true }],
          input: "",
          historyIndex: null,
        };

      case "clear":
        return { ...initialState, history: state.history };

      case "complete":
        return { ...state, input: completeCommand(state.input, commandNames) };

      case "historyOlder": {
        const historyIndex = older(state.history, state.historyIndex);
        if (historyIndex === null) return state;
        return { ...state, historyIndex, input: state.history[historyIndex] };
      }

      case "historyNewer": {
        const historyIndex = newer(state.history, state.historyIndex);
        const input = historyIndex === null ? "" : state.history[historyIndex];
        return { ...state, historyIndex, input };
      }
    }
  };
}

function submit(state: TerminalState, known: ReadonlySet<string>): TerminalState {
  const text = state.input.trim();
  const { name, args } = parseInput(text);
  const history = text ? [...state.history, text] : state.history;

  if (name === CLEAR_COMMAND) return { ...initialState, history };

  let newLines: Line[];
  if (!name) {
    newLines = [{ kind: "input", text: "", ok: true }];
  } else if (known.has(name)) {
    newLines = [
      { kind: "input", text, ok: true },
      { kind: "output", command: name, args },
    ];
  } else {
    newLines = [
      { kind: "input", text, ok: false },
      { kind: "error", command: name },
    ];
  }

  return {
    lines: [...state.lines, ...newLines],
    input: "",
    history,
    historyIndex: null,
  };
}
