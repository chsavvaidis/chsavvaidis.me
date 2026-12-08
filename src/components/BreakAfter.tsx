import { Fragment } from "react";

interface Props {
  text: string;
  /** Character after which a line break is allowed, e.g. "/" or "@". */
  char?: string;
}

/** Renders text with an optional line break (<wbr>) after each `char`, so long words wrap. */
export function BreakAfter({ text, char = "/" }: Props) {
  return text.split(char).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          {char}
          <wbr />
        </>
      )}
      {part}
    </Fragment>
  ));
}
