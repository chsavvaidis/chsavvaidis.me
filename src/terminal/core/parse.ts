/** The command name in a command line ("" when blank). Extra words are ignored. */
export function commandName(text: string): string {
  return text.trim().split(/\s+/)[0];
}
