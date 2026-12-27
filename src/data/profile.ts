// ".ts" is needed here: `npm run og` runs this file in plain Node.
import { experience } from "./experience.ts";

export const profile = {
  name: "Charalampos Savvaidis",
  tagline: "Lifelong learner",
  jobTitle: experience[0].title, // the current job comes first
  whoami:
    "I'm a Senior Software Engineer with a research background and 7 years in digital identity, access control, blockchain, smart contracts and web services. I build security-critical systems from scratch using standards such as OAuth 2.0, OpenID Connect and OpenID4VC. From concept to production, I own the full product lifecycle, lead technical architecture and mentor teams. I enjoy solving complex problems with clean, secure and reliable code across the stack. I'm also an open-source contributor.",
  email: "ch.savvaidis@gmail.com",
  github: { label: "chsavvaidis", url: "https://github.com/chsavvaidis" },
  linkedin: {
    label: "Charalampos Savvaidis",
    url: "https://www.linkedin.com/in/charalampos-savvaidis/",
  },
};
