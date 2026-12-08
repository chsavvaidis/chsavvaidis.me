import { profile } from "../data/profile";

/** Page title used in <title>, Open Graph and structured data. */
export const pageTitle = `${profile.name} · ${profile.jobTitle}`;

/** Meta description: the first sentence of the about text. */
export const pageDescription = profile.whoami.split(". ")[0] + ".";
