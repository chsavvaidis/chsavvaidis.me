/** One line in the terminal's scrollback. The live prompt is not a line: it is `TerminalState.input`. */
export type Line =
  | { kind: "banner" }
  /** A command the visitor entered. `ok` is false when the command does not exist. */
  | { kind: "input"; text: string; ok: boolean }
  /** The output of a known command, rendered by the UI from the command registry. */
  | { kind: "output"; command: string; args: string[] }
  /** "command not found" for an unknown command name. */
  | { kind: "error"; command: string };

export interface TerminalState {
  lines: Line[];
  /** Text in the live prompt. */
  input: string;
  /** Previously entered commands, oldest first. */
  history: string[];
  /** Position while browsing history with the arrow keys; null when not browsing. */
  historyIndex: number | null;
}

export type Action =
  | { type: "change"; value: string }
  | { type: "submit" }
  | { type: "cancel" }
  | { type: "clear" }
  | { type: "complete" }
  | { type: "historyOlder" }
  | { type: "historyNewer" };
