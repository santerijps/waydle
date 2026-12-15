import type { Status } from "./compare";

export const SQUARE: Record<Status, string> = {
  correct: "🟩",
  partial: "🟨",
  wrong: "🟥",
};

/** Spoiler-free result: a header, then one line of squares per row. */
export function shareText(opts: {
  appName: string;
  mode: string;
  puzzle: number;
  rows: Status[][];
  won: boolean;
  guessCount: number;
}): string {
  const { appName, mode, puzzle, rows, won, guessCount } = opts;
  const score = won
    ? `${guessCount} ${guessCount === 1 ? "guess" : "guesses"}`
    : "not solved";
  const header = `${appName} ${mode} #${puzzle}: ${score}`;
  return [header, ...rows.map((r) => r.map((s) => SQUARE[s]).join(""))].join(
    "\n",
  );
}
