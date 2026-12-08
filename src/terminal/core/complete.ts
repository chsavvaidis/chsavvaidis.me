import { parseInput } from "./parse";

/**
 * Tab completion: replaces the input with the first command whose name starts with
 * the typed command name. Returns the input unchanged when nothing matches.
 */
export function completeCommand(input: string, commandNames: readonly string[]): string {
  const { name } = parseInput(input);
  if (!name) return input;
  return commandNames.find((command) => command.startsWith(name)) ?? input;
}
