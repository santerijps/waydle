import type { Cell } from "./compare";

const SQUARE = { correct: "🟩", partial: "🟨", wrong: "🟥" } as const;

/** Spoiler-free result: one row of squares per guess. */
export function shareText(
  appName: string,
  puzzle: number,
  rows: Cell[][],
  won: boolean,
): string {
  const header = `${appName} Classic #${puzzle}: ${won ? rows.length : "X"} ${rows.length === 1 ? "guess" : "guesses"}`;
  const grid = rows.map((cells) => cells.map((c) => SQUARE[c.status]).join(""));
  return [header, ...grid].join("\n");
}
