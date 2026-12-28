export interface Project {
  name: string;
  url: string;
}

/** Starts the line after a job's bullets that links to its projects. */
export const projectsLabel = "EU-funded research projects";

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
    dates: "Feb 2024 – Present",
    bullets: [
      "Own the core digital credential issuance platform (Issuer2) and its OAuth 2.0 and OpenID4VCI library, used by 76,000+ developers and organizations. Set product direction, lead architecture, API design and code reviews.",
      "Advise and mentor engineering, product and business teams on standards, architecture and interoperability. Write internal RFCs and ADRs, and interview protocol engineering candidates.",
      "Independently architected and built the waltid-openid4vci library from scratch in Kotlin Multiplatform: an OAuth 2.0 authorization server and OpenID4VCI 1.0 issuer with pluggable handlers, signing and persistence.",
      "Independently architected and built Issuer2 from scratch in open-source and enterprise editions, supporting SD-JWT VC, W3C VC and ISO mdoc, external identity providers (IdPs), key management and credential status.",
      "Passed the OpenID Foundation’s conformance tests for OpenID4VCI 1.0 and HAIP 1.0 including FAPI 2.0 Security Profile requirements, with Issuer2 and its library. Automated tests in CI. Formal certification is pending.",
      "Implemented authorization code, pre-authorized code and refresh token grants, deferred and batch issuance, PKCE, PAR, RAR, DPoP, client attestation, key attestation, and credential request and response encryption.",
      "Delivered EUDI (eIDAS 2.0) credential issuance in SD-JWT VC and mdoc, with ARF-aligned metadata signing and X.509 certificate chain validation. Verified interoperability with the EUDI Wallet Reference Implementation.",
      "Led walt.id’s technical delivery for the EU-funded EBSI-VECTOR project, achieving interoperability with 12 partner identity solutions and passing EBSI conformance tests.",
      "Resolved 500+ bugs and standards-compliance issues across walt.id’s issuer, verifier and wallet products. Contribute to OpenID4VP, credential formats, status lists, DIDs, X.509, cryptography, KMS and web UIs.",
      "Represent walt.id in standards discussions within the OpenID Foundation’s Digital Credentials Protocols Working Group, at the Internet Identity Workshop (IIW) and at Digital Identity unConference Europe (DICE).",
    ],
  },
  {
    title: "Software Engineer - Blockchain / Identity / Web",
    org: "Centre for Research and Technology Hellas (CERTH) / Information Technologies Institute (ITI)",
    orgUrl: "https://www.certh.gr",
    dates: "Nov 2019 – Jan 2024",
    bullets: [
      "Architected, built and deployed identity, blockchain and web services for EU-funded R&D and client projects. Published four papers, wrote reusable libraries, microservices, project deliverables and documentation.",
      "Coordinated and mentored three junior engineers, assigned tasks, reviewed code and made architectural decisions. Provided technical training and interviewed candidates.",
      "Independently architected and built identity and access management (IAM) services with Go, Keycloak and Fabric CA for the Hyperledger Fabric network of a 17-partner EU energy project, covering user management, single sign-on (SSO), OAuth 2.0 authorization, identity federation and X.509 certificate management.",
      "Architected and integrated a decentralized identity solution for vehicle emissions reporting. Deployed it on site at the European Commission’s Joint Research Centre (JRC), which selected it for a research pilot.",
      "Independently developed an OpenID Connect (OIDC) provider in Python that enabled passwordless login with verifiable credentials for any OIDC application or identity provider. Later reused it in the JRC pilot.",
      "Architected and built a decentralized attribute-based access control (ABAC) system on Hyperledger Fabric, implementing the full OASIS XACML architecture with Go smart contracts and off-chain policy enforcement.",
      "Developed Node.js REST APIs for self-sovereign identity (SSI) on Hyperledger Aries and Indy, covering the full AnonCreds credential lifecycle and DIDComm messaging.",
      "Delivered identity services in Go for a blockchain-enabled e-voting system, using Keycloak for federated login, and Hyperledger Aries and Indy to issue and verify credentials and ballots for eligible voters.",
      "Developed identity agents with the Hyperledger Indy SDK for Node.js to protect vehicle electronic control units (ECUs) from unauthorized access over the CAN bus.",
      "Introduced CI with GitHub Actions, a Docker registry and clean architecture practices to the team.",
    ],
    projects: [
      { name: "ASSIST-IoT", url: "https://cordis.europa.eu/project/id/957258" },
      { name: "DIAS", url: "https://cordis.europa.eu/project/id/814951" },
      { name: "FEVER", url: "https://cordis.europa.eu/project/id/864537" },
      { name: "PharmaLedger", url: "https://cordis.europa.eu/project/id/853992" },
      { name: "TOKEN", url: "https://cordis.europa.eu/project/id/870603" },
    ],
  },
  {
    title: "Teaching & Lab Assistant",
    org: "Aristotle University of Thessaloniki",
    orgUrl: "https://www.auth.gr/",
    dates: "Feb 2022 – Jun 2023",
    program: "Master’s Program: Advanced Computer and Communication Systems",
    bullets: [
      "Lectured on permissioned blockchain technologies, combining theory with hands-on lab exercises.",
      "Supervised student research and assignments on Hyperledger Fabric smart contracts (chaincode).",
    ],
  },
];
