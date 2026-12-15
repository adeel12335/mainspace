/** Three overlapping source documents, drawn in as the hero settles. */
export function HeroMotif() {
  const rects = [
    { x: 34, y: 78, stroke: "rgba(216,171,77,.8)", delay: "0s" },
    { x: 150, y: 30, stroke: "rgba(226,236,248,.4)", delay: ".55s" },
    { x: 266, y: 112, stroke: "rgba(120,163,255,.75)", delay: ".9s" },
  ];
  const lines = [
    { y: 152, x2: 430, len: 150, delay: "1.2s" },
    { y: 178, x2: 436, len: 150, delay: "1.3s" },
    { y: 204, x2: 392, len: 110, delay: "1.4s" },
    { y: 244, x2: 430, len: 150, delay: "1.5s" },
    { y: 270, x2: 396, len: 110, delay: "1.6s" },
  ];

  return (
    <svg className="motif" viewBox="0 0 520 420" focusable="false">
      <g fill="none" strokeLinecap="round">
        {rects.map((r) => (
          <rect
            key={r.x}
            className="draw"
            style={{ ["--len" as string]: 980, animationDelay: r.delay }}
            x={r.x}
            y={r.y}
            width={196}
            height={256}
            rx={7}
            stroke={r.stroke}
            strokeWidth={1.5}
          />
        ))}
        <g stroke="rgba(226,236,248,.3)" strokeWidth={1.4}>
          {lines.map((l) => (
            <line
              key={l.y}
              className="draw"
              style={{ ["--len" as string]: l.len, animationDelay: l.delay }}
              x1={292}
              y1={l.y}
              x2={l.x2}
              y2={l.y}
            />
          ))}
        </g>
        <polyline
          className="draw"
          style={{ ["--len" as string]: 420, animationDelay: "1.1s" }}
          points="132,206 248,158 364,240"
          stroke="rgba(216,171,77,.75)"
          strokeWidth={1.5}
          strokeDasharray={420}
        />
      </g>
      <circle className="pulse" cx={132} cy={206} r={3.4} fill="#d8ab4d" />
      <circle className="pulse" cx={248} cy={158} r={3.4} fill="#d8ab4d" />
      <circle className="pulse" cx={364} cy={240} r={3.4} fill="#78a3ff" />
    </svg>
  );
}
