export interface ParsedInput {
  /** Command name, or "" for blank input. */
  name: string;
  args: string[];
}

/** Splits a command line into its name and arguments, ignoring extra whitespace. */
export function parseInput(text: string): ParsedInput {
  const [name = "", ...args] = text.trim().split(/\s+/);
  return { name, args };
}
