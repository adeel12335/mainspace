/* Line icons for the mega menu, drawn on a 24px grid, stroke only.
   Keys are the `icon` values in lib/site.ts NAV. */
const PATHS: Record<string, React.ReactNode> = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path className="icon-accent" d="m15 15 5.5 5.5" />
    </>
  ),
  draft: (
    <>
      <path d="m4 16 9-9 4 4-9 9-4 1v-5Zm9-9 2-2a2.8 2.8 0 0 1 4 4l-2 2" />
      <path className="icon-accent" d="M12 20h8" />
    </>
  ),
  fix: (
    <>
      <path d="M4 5.5h10M4 10h7M4 14.5h5" />
      <path className="icon-accent" d="m13 19 1-3.6 5.3-5.3a1.8 1.8 0 0 1 2.5 2.5l-5.3 5.3L13 19Z" />
    </>
  ),
  watch: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle className="icon-accent" cx="12" cy="12" r="3" />
    </>
  ),
  teach: (
    <>
      <path d="M3.5 5h17v11h-17z" />
      <path className="icon-accent" d="M8 20h8M12 16v4" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18M5 21V7l8-3v17m0-12h6v12" />
      <path className="icon-accent" d="M8.5 9h1m-1 3.5h1m-1 3.5h1m6.5-3.5h1m-1 3.5h1" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="7" r="3.25" />
      <path d="M5 20v-1a5.5 5.5 0 0 1 5.5-5.5h3A5.5 5.5 0 0 1 19 19v1H5Z" />
    </>
  ),
  cap: (
    <>
      <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11v5c1.4 2.7 9.6 2.7 11 0v-5" />
      <path className="icon-accent" d="M21.5 9v7" />
    </>
  ),
  heart: (
    <path d="M12 19 4.9 12.1a4.2 4.2 0 0 1 6-5.9L12 7.3l1.1-1.1a4.2 4.2 0 0 1 6 5.9L12 19Z" />
  ),
  check: (
    <>
      <path d="M7 3.5h7l4 4v13H7z" />
      <path className="icon-accent" d="m9.8 14 1.9 1.9 3.5-3.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path className="icon-accent" d="m8.8 12 2.2 2.2 4.3-4.4" />
    </>
  ),
  tag: (
    <>
      <path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5Z" />
      <circle className="icon-accent" cx="8" cy="8.5" r="1.5" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 2.5 20h19L12 3.5Z" />
      <path className="icon-accent" d="M12 10v4.5m0 2.5v.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path className="icon-accent" d="M12 11v5.5M12 7.5v.01" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3.5h12v17H6z" />
      <path className="icon-accent" d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  steps: (
    <>
      <path d="M4 19h5v-5h5V9h5V4" />
      <circle className="icon-accent" cx="19" cy="4" r="1.5" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path className="icon-accent" d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.01" />
    </>
  ),
};

export function NavIcon({ name }: { name?: string }) {
  if (!name || !PATHS[name]) return null;
  return (
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
