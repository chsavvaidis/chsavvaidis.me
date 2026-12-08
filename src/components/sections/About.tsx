import { profile } from "../../data/profile";

export function About() {
  return <p className="about">{profile.whoami}</p>;
}
