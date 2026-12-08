import type { Action } from "./types";

/** Maps a key press in the prompt to a terminal action, or null to let the browser handle it. */
export function keyToAction(key: string, ctrlKey: boolean): Action | null {
  if (ctrlKey) {
    switch (key.toLowerCase()) {
      case "l":
        return { type: "clear" };
      case "c":
        return { type: "cancel" };
      default:
        return null;
    }
  }
  switch (key) {
    case "Enter":
      return { type: "submit" };
    case "Tab":
      return { type: "complete" };
    case "ArrowUp":
      return { type: "historyOlder" };
    case "ArrowDown":
      return { type: "historyNewer" };
    default:
      return null;
  }
}
