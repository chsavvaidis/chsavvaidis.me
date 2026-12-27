import { useEffect, useReducer, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { PromptRow } from "../../components/PromptRow";
import { commandNames } from "../commands";
import { completeCommand } from "../core/complete";
import { keyToAction } from "../core/keys";
import { statusMessage } from "../core/messages";
import { commandName } from "../core/parse";
import { createTerminalReducer, initialState } from "../core/reducer";
import { LineView } from "./LineView";

const reducer = createTerminalReducer(commandNames);

export default function Terminal() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLElement>(null);
  const livePromptRef = useRef<HTMLDivElement>(null);

  // Keep what the visitor typed before this script had loaded.
  useEffect(() => {
    const typed = inputRef.current?.value;
    if (typed) dispatch({ type: "change", value: typed });
  }, []);

  // After every command, show its answer and keep the prompt ready for the next one.
  useEffect(() => {
    const livePrompt = livePromptRef.current!;
    if (livePrompt.offsetParent === null) return; // terminal view is hidden
    inputRef.current!.focus({ preventScroll: true });

    const command = Array.from(outputRef.current!.querySelectorAll(".prompt")).at(-1);
    if (!command) return; // first screen
    // An answer taller than the screen starts at the top. Otherwise, the prompt stays in view.
    const height = livePrompt.getBoundingClientRect().bottom - command.getBoundingClientRect().top;
    const tooTall = height > (window.visualViewport?.height ?? window.innerHeight);
    // A phone's keyboard would cover half of it. Moving the focus to the answer's heading closes the
    // keyboard, and screen readers go on from there. Tapping the prompt opens the keyboard again.
    const closeKeyboard = tooTall && isTouchScreen();
    if (closeKeyboard) command.querySelector("h2")?.focus({ preventScroll: true });
    // The closing keyboard makes the screen taller, and Chrome on Android then stops a smooth scroll
    // halfway. So the answer jumps to the top.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    (tooTall ? command : livePrompt).scrollIntoView({
      block: tooTall ? "start" : "nearest",
      behavior: reduceMotion || closeKeyboard ? "auto" : "smooth",
    });
  }, [state.lines]);

  // The prompt can be off screen after a long answer: bring it back for Tab and the arrow keys.
  useEffect(() => {
    if (state.input) inputRef.current!.scrollIntoView({ block: "nearest" });
  }, [state.input]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Page Down and Page Up scroll by a screen. Firefox would jump to the prompt instead.
    // With an empty prompt, Space and Shift+Space scroll too, like on any page.
    const space = event.key === " " && !state.input;
    const down = event.key === "PageDown" || (space && !event.shiftKey);
    const up = event.key === "PageUp" || (space && event.shiftKey);
    // With Ctrl, the Page keys switch tabs.
    if ((down || up) && !event.ctrlKey) {
      event.preventDefault();
      window.scrollBy({ top: window.innerHeight * (up ? -0.9 : 0.9) });
      return;
    }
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

  // On a tablet with a keyboard, the focus can be on an answer's heading (see above). Typing a
  // letter there goes back to the prompt. Space still scrolls the page.
  function handleTermKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target === inputRef.current || event.key.length !== 1 || event.key === " ") return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  // Clicking empty space in the terminal focuses the prompt (but not when selecting text or clicking a link).
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (window.getSelection()?.toString()) return;
    const target = event.target as HTMLElement;
    if (target.closest("a, input")) return;
    // On touch screens, focusing opens the keyboard. Don't do that while someone is reading:
    // on an answer, or anywhere when the prompt is off screen.
    const promptOnScreen = livePromptRef.current!.getBoundingClientRect().top < window.innerHeight;
    if (isTouchScreen() && (target.closest(".output") || !promptOnScreen)) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  const name = commandName(state.input);
  const inputColor = !state.input
    ? "text-slate-300"
    : commandNames.includes(name)
      ? "text-green-500"
      : "text-red-500";

  return (
    <div className="term" onClick={handleClick} onKeyDown={handleTermKeyDown}>
      <div className="column">
        {/* Screen readers say this after a command. The key makes it a new element every time, so
            they also say it when a command is repeated. */}
        <p role="status" className="sr-only">
          <span key={state.lines.length}>{statusMessage(state.lines)}</span>
        </p>
        <section ref={outputRef} aria-label="Terminal output">
          {state.lines.map((line, i) => (
            <LineView key={i} line={line} />
          ))}
        </section>
        <div ref={livePromptRef} className="live-prompt">
          <PromptRow status="idle">
            <input
              ref={inputRef}
              type="text"
              aria-label="Terminal command"
              aria-describedby="terminal-hint"
              className={`prompt-input ${inputColor}`}
              value={state.input}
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

function isTouchScreen(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

function hasSelection(input: HTMLInputElement): boolean {
  return input.selectionStart !== input.selectionEnd || !!window.getSelection()?.toString();
}
