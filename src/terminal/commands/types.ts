import type { ReactNode } from "react";

export interface CommandContext {
  args: string[];
  /** Names of all commands, in registry order. */
  commandNames: readonly string[];
}

export interface Command {
  name: string;
  /** Output for the scrollback. Omitted for commands handled by the reducer (clear). */
  render?: (context: CommandContext) => ReactNode;
}
