// ".ts" is needed here: `npm run og` runs this file in plain Node.
import { experience } from "./experience.ts";

export const profile = {
  name: "Charalampos Savvaidis",
  tagline: "Lifelong learner",
  jobTitle: experience[0].title, // the current job comes first
  whoami:
    "I’m a Software Engineer specializing in Digital Identity, Access Control Systems, Blockchains, Smart Contracts and Web Services. I focus on building digital identity systems that are secure by design, respect user privacy, and follow identity protocols and specifications such as OAuth2, OpenID Connect, OpenID4VC, Decentralized Identifiers, and Digital Credentials. I’m the kind of geek who’s passionate about cybersecurity, as well as writing clean, secure, and reliable code across the stack.",
  email: "ch.savvaidis@gmail.com",
  github: { label: "chsavvaidis", url: "https://github.com/chsavvaidis" },
  linkedin: {
    label: "Charalampos Savvaidis",
    url: "https://www.linkedin.com/in/charalampos-savvaidis/",
  },
};
