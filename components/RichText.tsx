import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Renders the copy's two inline marks without pulling in a markdown parser:
 *   [label](/href)  ->  a link, internal ones through next/link
 *   `text`          ->  a code span
 * Anything else is plain text, so the content files stay readable and nothing
 * is injected as raw HTML.
 */
const PATTERN = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/g;

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  PATTERN.lastIndex = 0;
  while ((match = PATTERN.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));

    const [, label, href, code] = match;
    if (code) {
      nodes.push(<code key={key++}>{code}</code>);
    } else if (href.startsWith("/")) {
      nodes.push(
        <Link key={key++} className="text-link" href={href}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={key++}
          className="text-link"
          href={href}
          {...(href.startsWith("http") ? { rel: "noopener" } : {})}
        >
          {label}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));

  return (
    <>
      {nodes.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}
