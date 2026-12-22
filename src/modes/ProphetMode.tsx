import { PROPHET_PUZZLES, PROPHETS } from "../data/prophets";
import { FigureMode } from "../game/FigureMode";

/** Guess the prophet. */
export function ProphetMode() {
  return (
    <FigureMode
      mode="prophet"
      seed={0x9209e7}
      prompt="Which prophet is this?"
      placeholder="Guess a prophet"
      puzzles={PROPHET_PUZZLES}
      figures={PROPHETS}
    />
  );
}
