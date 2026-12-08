import { education } from "../data/education";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { doiUrl, publications } from "../data/publications";
import { skills } from "../data/skills";

/** The full profile as Markdown, served at /llms-full.txt. */
export function buildLlmsFullTxt(siteUrl: string): string {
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
      "",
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

/**
 * Short index for LLMs and AI assistants, following https://llmstxt.org:
 * a title, a one-line summary, the about text, then lists of links.
 */
export function buildLlmsTxt(siteUrl: string): string {
  const url = (path: string) => new URL(path, siteUrl).href;
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.jobTitle}. ${profile.tagline}.`,
    "",
    profile.whoami,
    "",
    "## Profile",
    "",
    `- [Full profile](${url("llms-full.txt")}): experience, skills, education and publications in Markdown`,
    `- [Website](${siteUrl}): the same content as a web page`,
    `- [GitHub](${profile.github.url}): open-source code`,
    `- [LinkedIn](${profile.linkedin.url}): professional profile`,
    `- [Email](mailto:${profile.email}): contact`,
    "",
    "## Publications",
    "",
  ];
  for (const pub of publications) {
    const authors = `${pub.authorsBefore}${pub.me}${pub.authorsAfter}`;
    lines.push(`- [${pub.title}](${doiUrl(pub.doi)}): ${authors} (${pub.year}). ${pub.venue}.`);
  }
  return lines.join("\n") + "\n";
}
