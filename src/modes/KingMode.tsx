import { KING_PUZZLES, KINGS } from "../data/kings";
import { FigureMode } from "../game/FigureMode";

/** Guess the king. */
export function KingMode() {
  return (
    <FigureMode
      mode="king"
      seed={0x4b146}
      prompt="Which king is this?"
      placeholder="Guess a king"
      puzzles={KING_PUZZLES}
      figures={KINGS}
    />
  );
}
