import { profile } from "../../data/profile";
import { BreakAfter } from "../BreakAfter";
import { EnvelopeIcon, GitHubIcon, LinkedInIcon } from "../Icons";

// A non-breaking space keeps each icon on the same line as its label.
const NBSP = " ";

/**
 * Email, GitHub and LinkedIn links with icons. Layout comes from the surrounding view.
 * Screen readers skip the icons, so the labels name the site.
 */
export function Contact() {
  return (
    <ul className="contacts">
      <li>
        <a href={`mailto:${profile.email}`}>
          <EnvelopeIcon />
          {NBSP}
          <BreakAfter text={profile.email} char="@" />
        </a>
      </li>
      <li>
        <a href={profile.github.url} aria-label={`GitHub: ${profile.github.label}`}>
          <GitHubIcon />
          {NBSP}
          {profile.github.label}
        </a>
      </li>
      <li>
        <a href={profile.linkedin.url} aria-label={`LinkedIn: ${profile.linkedin.label}`}>
          <LinkedInIcon />
          {NBSP}
          {profile.linkedin.label}
        </a>
      </li>
    </ul>
  );
}
