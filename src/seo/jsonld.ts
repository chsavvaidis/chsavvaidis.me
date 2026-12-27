import { education } from "../data/education";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { authorLine, paperLink, publications } from "../data/publications";
import { pageTitle } from "./meta";

/** schema.org structured data (Person, ProfilePage, ScholarlyArticle) for search engines. */
export function buildJsonLd(siteUrl: string) {
  const personId = `${siteUrl}#person`;
  const currentJob = experience[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: siteUrl,
        email: profile.email,
        jobTitle: profile.jobTitle,
        description: profile.whoami,
        worksFor: { "@type": "Organization", name: currentJob.org, url: currentJob.orgUrl },
        alumniOf: education.map((entry) => ({
          "@type": "CollegeOrUniversity",
          name: entry.org,
          url: entry.orgUrl,
        })),
        sameAs: [profile.github.url, profile.linkedin.url],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}#page`,
        url: siteUrl,
        name: pageTitle,
        mainEntity: { "@id": personId },
      },
      ...publications.map((pub) => ({
        "@type": "ScholarlyArticle",
        headline: pub.title,
        datePublished: String(pub.year),
        isPartOf: { "@type": "CreativeWork", name: pub.venue },
        author: { "@id": personId },
        creditText: authorLine(pub),
        ...(pub.doi !== undefined
          ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: pub.doi } }
          : {}),
        sameAs: paperLink(pub).href,
      })),
    ],
  };
}
