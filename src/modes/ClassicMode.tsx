import { CHARACTERS } from "../data/characters";
import { GuessMode } from "../game/GuessMode";
import { ATTRIBUTES, compare } from "../lib/compare";

/** Guess the character from attribute feedback. */
export function ClassicMode() {
  return (
    <GuessMode
      mode="classic"
      label="Classic"
      prompt="Who is today’s character?"
      seed={0x5c1a55}
      puzzles={CHARACTERS}
      options={CHARACTERS}
      answerOf={(c) => c.id}
      placeholder="Guess a Bible character"
      columns={ATTRIBUTES}
      feedback={compare}
    />
  );
}
