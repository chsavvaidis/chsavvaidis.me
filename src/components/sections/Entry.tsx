import type { ReactNode } from "react";
import { BreakAfter } from "../BreakAfter";

interface Props {
  title: string;
  org: string;
  orgUrl: string;
  date: string;
  /** Optional line shown before the bullets (e.g. a programme or dissertation). */
  note?: string;
  bullets: string[];
  children?: ReactNode;
}

/** One job or degree: title, organisation, date, optional note and bullet points. */
export function Entry({ title, org, orgUrl, date, note, bullets, children }: Props) {
  return (
    <article className="entry">
      <h3 className="entry-title">
        <BreakAfter text={title} />
      </h3>
      <div className="entry-meta">
        <p className="entry-org">
          <a href={orgUrl}>{org}</a>
        </p>
        <p className="entry-date">{date}</p>
      </div>
      {note && <p className="entry-note">{note}</p>}
      <ul className="bullets">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {children}
    </article>
  );
}
