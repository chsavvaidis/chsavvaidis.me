import type { Command } from "./types";

const shortcuts = [
  ["[tab]", "complete command"],
  ["[ctrl+l]", "clear terminal"],
  ["[arrow-up]", "previous used command"],
  ["[arrow-down]", "next used command"],
] as const;

export const help: Command = {
  name: "help",
  render: ({ commandNames }) => (
    <div className="help">
      <p>Available Commands:</p>
      <ul className="help-commands">
        {commandNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <ul className="help-shortcuts">
        {shortcuts.map(([key, description]) => (
          <li key={key}>
            <kbd>{key}</kbd>: {description}
          </li>
        ))}
      </ul>
    </div>
  ),
};
