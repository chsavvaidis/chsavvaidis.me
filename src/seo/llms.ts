import { education } from "../data/education";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { doiUrl, publications } from "../data/publications";
import { skills } from "../data/skills";

/** Markdown summary of the site for LLMs and AI assistants (https://llmstxt.org). */
export function buildLlmsTxt(siteUrl: string): string {
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.jobTitle}. ${profile.tagline}.`,
    "",
    profile.whoami,
    "",
    "## Contact",
    "",
    `- Website: ${siteUrl}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github.url}`,
    `- LinkedIn: ${profile.linkedin.url}`,
    "",
    "## Experience",
    "",
  ];

  for (const job of experience) {
    lines.push(`### ${job.title}, ${job.org} (${job.dates})`, "");
    if (job.program) lines.push(job.program, "");
    for (const bullet of job.bullets) lines.push(`- ${bullet}`);
    if (job.projects) {
      lines.push("", "Contribution to research projects:", "");
      for (const project of job.projects) {
        lines.push(`- [${project.name}](${project.url})`);
        for (const item of project.items) lines.push(`  - ${item}`);
      }
    }
    lines.push("");
  }

  lines.push("## Skills", "");
  for (const skill of skills) lines.push(`- ${skill.label}: ${skill.value}`);

  lines.push("", "## Education", "");
  for (const entry of education) {
    lines.push(
      `### ${entry.degree}, ${entry.org} (${entry.date})`,
      "",
      `Dissertation: "${entry.dissertation}".`,
    );
    for (const bullet of entry.bullets) lines.push(`- ${bullet}`);
    lines.push("");
  }

  lines.push("## Publications", "");
  for (const pub of publications) {
    const authors = `${pub.authorsBefore}${pub.me}${pub.authorsAfter}`;
    lines.push(`- ${authors} (${pub.year}). "${pub.title}". In: ${pub.venue}. ${doiUrl(pub.doi)}`);
  }

  return lines.join("\n") + "\n";
}
