import type { ReactNode } from "react";

export interface CommandContext {
  /** All commands, in the order `help` lists them. */
  commands: readonly Command[];
}

export interface Command {
  name: string;
  /** Shown next to the name in `help`. */
  description: string;
  /** Output for the scrollback. Omitted for commands handled by the reducer (clear). */
  render?: (context: CommandContext) => ReactNode;
}
