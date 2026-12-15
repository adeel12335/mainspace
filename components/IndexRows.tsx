import Link from "next/link";

import type { IndexRow } from "@/lib/types";

export function IndexRows({ rows, cta }: { rows: IndexRow[]; cta: string }) {
  return (
    <div className="svc-rows">
      {rows.map((row, i) => (
        <article className="svc-row reveal" key={row.href}>
          <span className="svc-row-no" aria-hidden="true">
            {row.no ?? String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h2>{row.title}</h2>
            <p>{row.summary}</p>
          </div>
          <Link className="alink" href={row.href}>
            {cta} <i aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
