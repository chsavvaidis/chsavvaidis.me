import { Fragment } from "react";
import type { Command } from "./types";

const shortcuts = [
  ["[tab]", "complete command"],
  ["[ctrl+l]", "clear terminal"],
  ["[arrow-up]", "previous used command"],
  ["[arrow-down]", "next used command"],
] as const;

export const help: Command = {
  name: "help",
  description: "show this list",
  render: ({ commands }) => (
    <div className="help">
      <p>Available Commands:</p>
      <dl className="help-list help-commands">
        {commands.map(({ name, description }) => (
          <Fragment key={name}>
            <dt>{name}</dt>
            <dd>{description}</dd>
          </Fragment>
        ))}
      </dl>
      <dl className="help-list help-shortcuts">
        {shortcuts.map(([key, description]) => (
          <Fragment key={key}>
            <dt>
              <kbd>{key}</kbd>
            </dt>
            <dd>{description}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  ),
};
