import { PromptRow } from "../../components/PromptRow";
import { commands, findCommand } from "../commands";
import { notFoundMessage } from "../core/messages";
import type { Line } from "../core/types";
import { Banner } from "./Banner";

export function LineView({ line }: { line: Line }) {
  switch (line.kind) {
    case "banner":
      return <Banner />;

    case "input":
      return (
        <PromptRow status={line.ok ? "ok" : "error"}>
          <span className={line.ok ? "text-green-500" : "text-red-500"}>{line.text}</span>
        </PromptRow>
      );

    case "output":
      return (
        <div className="output" data-command={line.command}>
          {findCommand(line.command)?.render?.({ commands })}
        </div>
      );

    case "error":
      return (
        <div className="output">
          <p>{notFoundMessage(line.command)}</p>
        </div>
      );
  }
}
