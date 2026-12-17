import { profile } from "../../data/profile";
import { Contact } from "../../components/sections/Contact";

export function Banner() {
  return (
    <div>
      <p className="banner-name">{profile.name}</p>
      <p className="job-title">{profile.jobTitle}</p>
      <p className="tagline">{profile.tagline}</p>
      <Contact />
      <p className="banner-hint">Type "help" to see the list of available commands.</p>
    </div>
  );
}
