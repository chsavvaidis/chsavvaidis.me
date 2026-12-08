import { profile } from "../../data/profile";
import { Contact } from "../../components/sections/Contact";

export function Banner() {
  return (
    <div className="banner">
      <span className="banner-name">{profile.name}</span>
      <span>{profile.tagline}</span>
      <Contact />
      <p className="banner-hint">Type 'help' to see the list of available commands.</p>
    </div>
  );
}
