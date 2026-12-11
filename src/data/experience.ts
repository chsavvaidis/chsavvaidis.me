export interface Project {
  name: string;
  url: string;
  items: string[];
}

export interface Job {
  title: string;
  org: string;
  orgUrl: string;
  dates: string;
  program?: string;
  bullets: string[];
  projects?: Project[];
}

export const experience: Job[] = [
  {
    title: "Software Engineer - Digital Identity",
    org: "walt.id",
    orgUrl: "https://www.walt.id/",
    dates: "Feb 2024 - Present",
    bullets: [
      "Designed and maintained core components for both open-source libraries and enterprise-grade digital identity and wallet products, including support for OAuth 2.0, OpenID Connect, OpenID4VC, Decentralized Identifiers, Digital Credentials and cryptographic utilities using Kotlin and Vue.js.",
      "Identified and resolved over 100 critical bugs and compliance issues, ensuring full alignment with evolving digital identity industry specifications.",
      "Led and maintained standards-compliant implementations of OID4VCI (D11/D13) and SD-JWT VC (v0.4) across both product lines",
      "Designed and led the implementation of product compliance with the European Blockchain Services Infrastructure (EBSI), ensuring alignment with EU digital identity specifications.",
      "Led the design and implementation of our team’s contributions to EU-funded EBSI VECTOR project, achieving full interoperability with 6+ partners’ digital identity products and managing the whole grant.",
      "Authored RFCs, architectural decision records (ADRs), solution diagrams, and both internal and public technical documentation to guide architecture and development.",
    ],
  },
  {
    title: "Software Engineer - Blockchain/Identity/Web",
    org: "Centre for Research and Technology Hellas (CERTH) / Information Technologies Institute (ITI)",
    orgUrl: "https://www.certh.gr",
    dates: "Nov 2019 - Jan 2024",
    bullets: [
      "Research, design, development and deployment of a variety of software solutions that span the entire stack of digital identity, blockchain networks, smart contracts and (off-chain) web services, in the context of R&D projects.",
      "Development of reusable libraries and micro-services.",
      "Team efforts coordination and technical training provision.",
      "Introduction of new technologies, tools and technical workflows.",
      "Participation in drafting technical documentation and project deliverables.",
    ],
    projects: [
      {
        name: "ASSIST-IoT",
        url: "https://cordis.europa.eu/project/id/957258",
        items: [
          "Designed and implemented a decentralized attribute-based access control (ABAC) system, utilizing a smart contract ecosystem written in Golang, on top of the Hyperledger Fabric blockchain, compliant with the OASIS XACML standard.",
        ],
      },
      {
        name: "DIAS",
        url: "https://cordis.europa.eu/project/id/814951",
        items: [
          "Developed self-sovereign identity agents using Hyperledger Indy Node.js SDK within an end-to-end system securing vehicle ECUs against unauthorized access over CAN bus networks.",
        ],
      },
      {
        name: "FEVER",
        url: "https://cordis.europa.eu/project/id/864537",
        items: [
          "Led the design and development of identity and access management (IAM) services using Golang, Keycloak, and Fabric CA, supporting user management, single sign-on (SSO), application authorization, federated identity, and X.509 certificate management across the project consortium’s (10 partners) Hyperledger Fabric blockchain infrastructure.",
        ],
      },
      {
        name: "PharmaLedger",
        url: "https://cordis.europa.eu/project/id/853992",
        items: [
          "Designed and developed an OpenId Connect compliant identity provider applying Verifiable Credentials as authentication method.",
        ],
      },
      {
        name: "TOKEN",
        url: "https://cordis.europa.eu/project/id/870603",
        items: [
          "Built easy-to-use RESTful APIs using Node.js, MongoDB, WebSocket, Hyperledger Aries and Hyperledger Indy, that allow the development of self-sovereign identity ecosystems.",
          "Delivered the identity services of a blockchain-enabled e-voting system using Golang, Keycloak, Hyperledger Aries, and Hyperledger Indy, integrating federated and self-sovereign identities, ensuring reliable issuance and verification of eligible voters' identity and ballot.",
        ],
      },
    ],
  },
  {
    title: "Teaching & Lab Assistant",
    org: "Aristotle University of Thessaloniki (AUTH)",
    orgUrl: "https://www.auth.gr/",
    dates: "Feb 2022 - Jun 2023",
    program: "Master's Program: Advanced Computer and Communication Systems",
    bullets: [
      "Lectured on permissioned blockchain technologies, combining theoretical foundations with hands-on lab exercises.",
      "Supervised student research and assignments involving Hyperledger Fabric platform and smart contract (chaincode) development.",
    ],
  },
];
