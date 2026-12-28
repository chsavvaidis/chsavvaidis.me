import { Fragment } from "react";
import { experience, projectsLabel, type Project } from "../../data/experience";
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

/** One line after the bullets: the label, then a link to each project. */
function Projects({ projects }: { projects: Project[] }) {
  return (
    <p className="projects">
      {projectsLabel}:{" "}
      {projects.map((project, index) => (
        <Fragment key={project.name}>
          {index > 0 && ", "}
          <a href={project.url}>{project.name}</a>
        </Fragment>
      ))}
    </p>
  );
}
