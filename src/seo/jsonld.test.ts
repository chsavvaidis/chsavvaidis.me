import { describe, expect, it } from "vitest";
import { profile } from "../data/profile";
import { paperLink, publications } from "../data/publications";
import { buildJsonLd } from "./jsonld";

const site = "https://example.com/";

describe("buildJsonLd", () => {
  const graph = buildJsonLd(site)["@graph"];

  it("describes the person with profile links", () => {
    const person = graph.find((node) => node["@type"] === "Person");
    expect(person).toMatchObject({
      "@id": `${site}#person`,
      name: profile.name,
      url: site,
      sameAs: [profile.github.url, profile.linkedin.url],
    });
  });

  it("links the profile page to the person", () => {
    const page = graph.find((node) => node["@type"] === "ProfilePage");
    expect(page).toMatchObject({ url: site, mainEntity: { "@id": `${site}#person` } });
  });

  it("lists every publication with its DOI, or its own page if it has none", () => {
    const articles = graph.filter((node) => node["@type"] === "ScholarlyArticle");
    expect(articles).toHaveLength(publications.length);
    for (const [i, article] of articles.entries()) {
      expect(article).toMatchObject({
        headline: publications[i].title,
        sameAs: paperLink(publications[i]).href,
      });
      const doi = publications[i].doi;
      if (doi) expect(article).toMatchObject({ identifier: { propertyID: "DOI", value: doi } });
      else expect(article).not.toHaveProperty("identifier");
    }
  });

  it("serialises to valid JSON", () => {
    expect(() => JSON.parse(JSON.stringify(buildJsonLd(site)))).not.toThrow();
  });
});
