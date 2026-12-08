import { education } from "../../data/education";
import { Entry } from "./Entry";

export function Education() {
  return education.map((entry) => (
    <Entry
      key={entry.degree}
      title={entry.degree}
      org={entry.org}
      orgUrl={entry.orgUrl}
      date={entry.date}
      note={`Dissertation: "${entry.dissertation}".`}
      bullets={entry.bullets}
    />
  ));
}
