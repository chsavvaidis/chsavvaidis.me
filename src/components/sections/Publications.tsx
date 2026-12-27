import { paperLink, publications } from "../../data/publications";

export function Publications() {
  return (
    <ul className="pubs">
      {publications.map((pub) => {
        const link = paperLink(pub);
        return (
          <li key={link.href}>
            {pub.authorsBefore}
            <b className="pub-me">{pub.me}</b>
            {pub.authorsAfter} ({pub.year}). "{pub.title}". In: {pub.venue}.
            <br />
            <a className="doi" href={link.href}>
              {link.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
