/**
 * Articles our editors have contributed to on Wikipedia as volunteers.
 *
 * This is deliberately NOT presented as client work. None of it was paid, so
 * none of it carries a paid-contribution disclosure, and claiming it as client
 * work would contradict both the disclosure policy and everything else on this
 * site. The descriptions are Wikipedia's own short descriptions, so a reader
 * can check every line against the article itself.
 *
 * Checked against the live articles on 16 December 2026.
 */

export type WorkEntry = {
  title: string;
  /** Wikipedia's own short description for the article. */
  description: string;
  url: string;
};

export type WorkGroup = {
  heading: string;
  note: string;
  entries: WorkEntry[];
};

export const WORK: WorkGroup[] = [
  {
    heading: "Philosophy and ethics",
    note: "Most of our volunteer editing has been on academic biographies, where notability turns on a subject-specific guideline rather than on press coverage.",
    entries: [
      {
        title: "John Finnis",
        description: "Australian legal scholar and philosopher (born 1940)",
        url: "https://en.wikipedia.org/wiki/John_Finnis",
      },
      {
        title: "David DeGrazia",
        description: "American philosopher, specialising in bioethics and animal ethics",
        url: "https://en.wikipedia.org/wiki/David_DeGrazia",
      },
      {
        title: "John E. Hare",
        description: "British philosopher and ethicist, Noah Porter Professor Emeritus at Yale",
        url: "https://en.wikipedia.org/wiki/John_E._Hare",
      },
      {
        title: "Christopher Kaczor",
        description: "American philosopher and bioethicist at Loyola Marymount University",
        url: "https://en.wikipedia.org/wiki/Christopher_Kaczor",
      },
      {
        title: "Mark C. Murphy",
        description: "American philosopher",
        url: "https://en.wikipedia.org/wiki/Mark_C._Murphy",
      },
    ],
  },
  {
    heading: "Film and television",
    note: "Biographies of performers are held to Wikipedia's rules for living people, where every claim needs a reliable source and unsourced personal detail is removed quickly.",
    entries: [
      {
        title: "Mena Suvari",
        description: "American actress (born 1979)",
        url: "https://en.wikipedia.org/wiki/Mena_Suvari",
      },
      {
        title: "David Bianchi",
        description: "American-Brazilian actor, producer and screenwriter",
        url: "https://en.wikipedia.org/wiki/David_Bianchi",
      },
    ],
  },
];
