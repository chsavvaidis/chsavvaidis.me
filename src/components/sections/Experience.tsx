import { experience, type Project } from "../../data/experience";
import { Entry } from "./Entry";

export function Experience() {
  return experience.map((job) => (
    <Entry
      key={job.org}
      title={job.title}
      org={job.org}
      orgUrl={job.orgUrl}
      date={job.dates}
      note={job.program}
      bullets={job.bullets}
    >
      {job.projects && <Projects projects={job.projects} />}
    </Entry>
  ));
}

function Projects({ projects }: { projects: Project[] }) {
  return (
    <>
      <p className="projects-intro">Contribution to research projects:</p>
      <ul className="projects">
        {projects.map((project) => (
          <li key={project.name}>
            <a href={project.url}>{project.name}</a>
            <ul className="project-items">
              {project.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
