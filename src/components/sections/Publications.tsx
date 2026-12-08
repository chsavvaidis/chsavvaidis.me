import { doiUrl, publications } from "../../data/publications";

export function Publications() {
  return (
    <ul className="pubs">
      {publications.map((pub) => (
        <li key={pub.doi}>
          {pub.authorsBefore}
          <b className="pub-me">{pub.me}</b>
          {pub.authorsAfter} ({pub.year}). "{pub.title}". In: {pub.venue}.
          <br />
          <a className="doi" href={doiUrl(pub.doi)}>
            doi: {pub.doi}
          </a>
        </li>
      ))}
    </ul>
  );
}
