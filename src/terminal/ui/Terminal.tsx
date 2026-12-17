import { useEffect, useReducer, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { PromptRow } from "../../components/PromptRow";
import { commandNames } from "../commands";
import { completeCommand } from "../core/complete";
import { keyToAction } from "../core/keys";
import { commandName } from "../core/parse";
import { createTerminalReducer, initialState } from "../core/reducer";
import { LineView } from "./LineView";

const reducer = createTerminalReducer(commandNames);

export default function Terminal() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep what the visitor typed before this script had loaded.
  useEffect(() => {
    const typed = inputRef.current?.value;
    if (typed) dispatch({ type: "change", value: typed });
  }, []);

  // After every command, keep the prompt focused and in view, like a real terminal.
  useEffect(() => {
    const input = inputRef.current;
    if (!input || input.offsetParent === null) return; // terminal view is hidden
    input.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    input.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }, [state.lines]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const action = keyToAction(event.key, event.ctrlKey);
    if (!action) return;
    // Let Ctrl+C copy when text is selected.
    if (action.type === "cancel" && hasSelection(event.currentTarget)) return;
    // Let Shift+Tab move focus, and Tab too when there is nothing to complete.
    const nothingToComplete = completeCommand(state.input, commandNames) === state.input;
    if (action.type === "complete" && (event.shiftKey || nothingToComplete)) return;
    event.preventDefault();
    dispatch(action);
  }

  // Clicking empty space in the terminal focuses the prompt (but not when selecting text or clicking a link).
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (window.getSelection()?.toString()) return;
    if ((event.target as HTMLElement).closest("a, input")) return;
    inputRef.current?.focus();
  }

  const name = commandName(state.input);
  const inputColor = !state.input
    ? "text-slate-300"
    : commandNames.includes(name)
      ? "text-green-500"
      : "text-red-500";

  return (
    <div className="term" onClick={handleClick}>
      <div className="column">
        <div role="log" aria-label="Terminal output">
          {state.lines.map((line, i) => (
            <LineView key={i} line={line} commandNames={commandNames} />
          ))}
        </div>
        <div className="live-prompt">
          <PromptRow status="idle">
            <input
              ref={inputRef}
              type="text"
              aria-label="Terminal command"
              className={`prompt-input ${inputColor}`}
              value={state.input}
              size={Math.max(state.input.length, 1)}
              onChange={(event) => dispatch({ type: "change", value: event.target.value })}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              enterKeyHint="go"
            />
          </PromptRow>
        </div>
      </div>
    </div>
  );
}

function hasSelection(input: HTMLInputElement): boolean {
  return input.selectionStart !== input.selectionEnd || !!window.getSelection()?.toString();
}
