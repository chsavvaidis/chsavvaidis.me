import { About } from "../../components/sections/About";
import { Contact } from "../../components/sections/Contact";
import { Education } from "../../components/sections/Education";
import { Experience } from "../../components/sections/Experience";
import { Publications } from "../../components/sections/Publications";
import { Skills } from "../../components/sections/Skills";
import { CLEAR_COMMAND } from "../core/reducer";
import { help } from "./help";
import type { Command } from "./types";

/** All terminal commands, in the order `help` lists them. */
export const commands: readonly Command[] = [
  help,
  {
    name: "whoami",
    render: () => (
      <>
        <About />
        <Contact />
      </>
    ),
  },
  { name: "experience", render: () => <Experience /> },
  { name: "skills", render: () => <Skills /> },
  { name: "education", render: () => <Education /> },
  { name: "publications", render: () => <Publications /> },
  { name: CLEAR_COMMAND },
];

export const commandNames: readonly string[] = commands.map((command) => command.name);

export function findCommand(name: string): Command | undefined {
  return commands.find((command) => command.name === name);
}
