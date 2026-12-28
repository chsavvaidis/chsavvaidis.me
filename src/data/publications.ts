/** Author list is split around the site owner's name so it can be highlighted. */
export type Publication = {
  authorsBefore: string;
  me: string;
  authorsAfter: string;
  year: number;
  title: string;
  venue: string;
} & ({ doi: string; url?: never } | { url: string; doi?: never }); // a DOI, or the paper's own page

export const publications: Publication[] = [
  {
    authorsBefore: "Kassem, H., …, ",
    me: "C. Savvaidis",
    authorsAfter: ", et al.",
    year: 2026,
    title:
      "Decentralized AI Governance Must Decouple Policy Processing from Capability Enforcement",
    venue:
      "40th Annual Conference on Neural Information Processing Systems (NeurIPS), Position Paper Track",
    url: "https://openreview.net/forum?id=h7aiv9G7qm",
  },
  {
    authorsBefore: "",
    me: "Savvaidis, C.",
    authorsAfter: ", et al.",
    year: 2022,
    title: "Decentralising Access Control for IoT environment",
    venue: "IEEE 8th World Forum on Internet of Things (WF-IoT)",
    doi: "10.1109/WF-IoT54382.2022.10152066",
  },
  {
    authorsBefore: "Černe, G., …, ",
    me: "C. Savvaidis",
    authorsAfter: ", et al.",
    year: 2022,
    title: "Organizing the flexible energy market for bridging smart energy communities",
    venue: "18th International Conference on the European Energy Market (EEM)",
    doi: "10.1109/EEM54602.2022.9920991",
  },
  {
    authorsBefore: "Terzi, S., ",
    me: "C. Savvaidis",
    authorsAfter: ", et al.",
    year: 2021,
    title:
      "Decentralizing Identity Management and Vehicle Rights Delegation through Self-Sovereign Identities and Blockchain",
    venue: "IEEE 45th Annual Computers, Software, and Applications Conference (COMPSAC)",
    doi: "10.1109/COMPSAC51774.2021.00168",
  },
  {
    authorsBefore: "Terzi, S., ",
    me: "C. Savvaidis",
    authorsAfter: ", et al.",
    year: 2020,
    title: "Securing Emission Data of Smart Vehicles with Blockchain and Self-Sovereign Identities",
    venue: "IEEE International Conference on Blockchain (Blockchain)",
    doi: "10.1109/Blockchain50366.2020.00067",
  },
];

/** All authors of a paper, as one line of text. */
export const authorLine = (pub: Publication) => `${pub.authorsBefore}${pub.me}${pub.authorsAfter}`;

/** Where to read a paper, and the text for that link. */
export const paperLink = (pub: Publication) =>
  pub.doi !== undefined
    ? { href: `https://doi.org/${pub.doi}`, text: `doi: ${pub.doi}` }
    : { href: pub.url, text: `url: ${pub.url}` };
