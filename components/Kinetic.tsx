import { Fragment, type ElementType } from "react";

/**
 * A heading whose words rise into place when it scrolls into view.
 *
 * The words are split here rather than by a script after hydration, so the
 * markup the crawler sees is the markup React owns, and nothing mutates the
 * DOM behind React's back on a route change.
 */
export function Kinetic({
  as: Tag = "h2" as ElementType,
  text,
  mark,
  accent,
  accentLast,
  id,
  className,
  style,
}: {
  as?: ElementType;
  text: string;
  /** One word to carry the underline, as in "Know where you stand". */
  mark?: string;
  /** Words to pick out in the accent colour, as in "follows Wikipedia's rules". */
  accent?: string[];
  /** Pick out the last word. Used where the copy comes from content/. */
  accentLast?: boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  const isAccent = (word: string, i: number) =>
    (accentLast && i === words.length - 1 && words.length > 2) || (accent ?? []).includes(word);

  return (
    <Tag id={id} className={["rt", className].filter(Boolean).join(" ")} style={style}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">
            <i style={{ transitionDelay: `${(i * 0.055).toFixed(3)}s` }}>
              {mark && word === mark ? (
                <span className="mark">{word}</span>
              ) : isAccent(word, i) ? (
                <em className="it">{word}</em>
              ) : (
                word
              )}
            </i>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
