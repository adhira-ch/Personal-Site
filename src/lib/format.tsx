import { Fragment, type ReactNode } from "react";

/** Renders `**bold**` segments in plain text */
export function renderBoldMarkdown(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part.split("\n").map((line, j) =>
      j > 0 ? (
        <Fragment key={`${i}-${j}`}>
          <br />
          {line}
        </Fragment>
      ) : (
        line
      )
    );
  });
}
