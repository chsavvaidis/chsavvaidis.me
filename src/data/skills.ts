export interface SkillRow {
  label: string;
  value: string;
}

export const skills: SkillRow[] = [
  {
    label: "Identity Protocols",
    value: "OAuth 2.0, OpenID Connect, FAPI 2.0, OpenID4VCI, OpenID4VP (DCQL), SIOPv2, HAIP",
  },
  { label: "Access Control", value: "RBAC, ABAC, OASIS XACML, AuthzForce, OpenID AuthZEN" },
  {
    label: "Digital Credentials",
    value:
      "SD-JWT VC, ISO mdoc (ISO/IEC 18013-5, 18013-7), Token Status List, W3C Verifiable Credentials (Bitstring Status List), AnonCreds, W3C Digital Credentials API",
  },
  {
    label: "EU Digital Identity",
    value: "EUDI Wallet ecosystem (ARF), eIDAS 2.0, EBSI, EU Trusted Lists",
  },
  {
    label: "Decentralized Identity",
    value:
      "W3C Decentralized Identifiers (did:web, did:key, did:jwk, did:ebsi, did:sov), DIDComm Messaging, DIF Presentation Exchange, Hyperledger Aries, ACA-Py",
  },
  {
    label: "PKI & Cryptography",
    value:
      "X.509, PKCS, HashiCorp Vault, JOSE (JWS, JWE, JWK), JWT, COSE (COSE_Sign1, COSE_Mac0, COSE_Key), CWT",
  },
  { label: "IAM Platforms", value: "Keycloak, Auth0, Okta, Ory" },
  {
    label: "Blockchain",
    value: "Hyperledger Fabric (Go chaincode, Go SDK, Fabric CA), Hyperledger Indy, Monero",
  },
  {
    label: "Programming",
    value: "Kotlin (KMP), Go, Python, TypeScript, JavaScript (Node.js, Vue.js, React), Bash",
  },
  {
    label: "Infrastructure & Tools",
    value:
      "AWS, Cloudflare Workers, Docker, Kubernetes, Helm, Grafana, Git, GitHub Actions, NGINX, Caddy, Apache APISIX, OpenAPI",
  },
  { label: "Databases", value: "PostgreSQL, MongoDB, CouchDB, Redis" },
  {
    label: "AI & LLM",
    value:
      "Claude Code, OpenAI Codex, MCP, Orca, Superpowers, multi-agent workflows, context engineering (Agent Skills, hooks)",
  },
  { label: "Languages", value: "English (Full Professional Proficiency), Greek (Native)" },
];
