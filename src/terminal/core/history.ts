// Shell-style history navigation. `index` is the history entry shown in the prompt,
// or null when the visitor is typing a new command.

/** Arrow up: one entry older, stopping at the oldest. */
export function older(history: readonly string[], index: number | null): number | null {
  if (history.length === 0) return null;
  if (index === null) return history.length - 1;
  return Math.max(0, index - 1);
}

/** Arrow down: one entry newer; past the newest returns to an empty prompt (null). */
export function newer(history: readonly string[], index: number | null): number | null {
  if (index === null) return null;
  return index + 1 < history.length ? index + 1 : null;
}
