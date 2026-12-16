/*
  The odds a draft actually faces, drawn from the one sample the section cites.

  This replaces a line-art motif that decorated the section without saying
  anything. Form is a meter list: several ratios, one per named row, each
  measured against its own whole.

  The two groups are not one series, and that matters. 68% is a DECLINE rate
  and the other two are APPROVAL rates, so laying all three out as one run of
  bars would invite the reader to compare a long bar against short ones and
  draw the wrong conclusion. The group headings carry that distinction, not
  colour, and every figure is also present as text.

  Nothing here is derived. "68% declined" does not become "32% approved",
  because the sample may hold drafts that were never resolved either way.
*/

type Row = { n: number; of: string };

const GROUPS: { heading: string; note: string; rows: Row[] }[] = [
  {
    heading: "Declined",
    note: "the whole sample",
    rows: [{ n: 68, of: "of 1,009 drafts sent for review" }],
  },
  {
    heading: "Approved",
    note: "by subject type",
    rows: [
      { n: 15, of: "of business drafts" },
      { n: 6, of: "of tech company drafts" },
    ],
  },
];

export function DraftOdds() {
  return (
    <div className="odds">
      {GROUPS.map((group) => (
        <section className="odds-group" key={group.heading}>
          <h3 className="odds-heading">
            {group.heading}
            <span>{group.note}</span>
          </h3>
          {group.rows.map((row) => (
            <div className="odd" key={row.of}>
              <p className="odd-line">
                <b className="odd-number">{row.n}</b>
                <span className="odd-pc">%</span>
                <span className="odd-of">{row.of}</span>
              </p>
              <span className="odds-bar" aria-hidden="true">
                <b style={{ width: `${row.n}%` }} />
              </span>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
