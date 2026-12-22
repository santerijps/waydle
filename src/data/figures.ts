import type { Named } from "../lib/search";

/** A king or prophet the player can guess. */
export type Figure = Named;

export type ClueKind =
  | "Emojis"
  | "Feature" // something the person did or was known for
  | "Prophecy" // given to or about a king; spoken by a prophet
  | "Quote" // the person's own words, or the words of their book
  | "Reign"
  | "Verse"; // the Bible's words about the person

/** The kinds whose text is scripture, shown in quotation marks. */
export const SCRIPTURE_KINDS: ReadonlySet<ClueKind> = new Set([
  "Prophecy",
  "Quote",
  "Verse",
]);

export interface FigureClue {
  kind: ClueKind;
  /**
   * For SCRIPTURE_KINDS, an exact WEB excerpt of the verse at `ref`, where
   * "…" stands for words left out. test/content.test.ts checks this.
   */
  text: string;
  /** Shown once the game is over. */
  ref: string;
}

/** Five clues about one person, from vague to specific, revealed one at a time. */
export interface FigurePuzzle {
  /** Id of the answer in the mode's list of figures. */
  figure: string;
  clues: FigureClue[];
}
