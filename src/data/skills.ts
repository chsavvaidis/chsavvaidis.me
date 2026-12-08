export interface SkillRow {
  label: string;
  value: string;
}

export const skills: SkillRow[] = [
  {
    label: "Programming & Scripting Languages",
    value: "Kotlin, Go, Bash, Typescript/Javascript(Node.js, Vue.js, React.js), Python",
  },
  {
    label: "Decentralized Identifiers",
    value: "W3C Decentralized Identifiers Core, did:web, did:key, did:jwk, did:ebsi, did:sov",
  },
  {
    label: "Digital Credentials",
    value: "W3C Verifiable Credentials, SD-JWT VC , X.509, ISO 18013-5(mDocs), AnonCreds",
  },
  { label: "Transport/Exchange Protocols", value: "OpenID4VC (OID4VCI/OID4VP/SIOPv2), DIDComm" },
  { label: "IAM Standards", value: "OAuth, OpenID Connect, OASIS XACML" },
  { label: "IAM Platforms", value: "Keycloak, AuthzForce, Auth0" },
  { label: "Blockchain Platforms", value: "Hyperledger Indy, Hyperledger Fabric" },
  { label: "Blockchain Tools", value: "CCKit, fabric-chaincode-go, fabric-sdk-go" },
  { label: "Self-Sovereign Identity Frameworks", value: "Hyperledger Aries, EBSI" },
  {
    label: "Self-Sovereign Identity Tools",
    value: "indy-sdk, ACA-Py, aries-framework-go, waltid-identity",
  },
  { label: "Markup & Style Sheet Languages", value: "HTML, XML, CSS" },
  {
    label: "Containerization/Virtualization/Cloud Providers",
    value: "Docker, Kubernetes, VirtualBox, Vagrant, AWS",
  },
  { label: "Databases", value: "MongoDB, CouchDB" },
  { label: "Web Servers", value: "Nginx, Caddy, Apache APISIX" },
  {
    label: "Miscellaneous",
    value:
      "Git, GitHub Actions, Open API 2.0/3.0, Fabric CA, Latex, Postman, Draw.io, Visual Paradigm, VSCode",
  },
  { label: "Operating Systems", value: "GNU/Linux(Debian, Ubuntu), Windows(7,10)" },
  { label: "Languages", value: "English(Professional working proficiency), Greek(Native)" },
];
