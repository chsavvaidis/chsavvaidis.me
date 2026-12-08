import { skills } from "../../data/skills";
import { BreakAfter } from "../BreakAfter";

export function Skills() {
  return (
    <dl className="skills">
      {skills.map((skill) => (
        <div key={skill.label} className="skill">
          <dt>
            <BreakAfter text={skill.label} />
          </dt>
          <dd>
            <BreakAfter text={skill.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
