import type { Line } from "./types";

export function notFoundMessage(command: string): string {
  return `command not found: ${command}. Please enter "help" to see list of available commands.`;
}

/** The short line that screen readers say after a command. They don't read out the whole answer. */
export function statusMessage(lines: readonly Line[]): string {
  const last = lines.at(-1);
  switch (last?.kind) {
    case "output":
      return `${last.command}: answer shown below`;
    case "error":
      return notFoundMessage(last.command);
    default:
      return "";
  }
}
