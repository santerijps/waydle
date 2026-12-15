import { ABOUT_CHARACTERS } from "../data/about/characters";
import { CHARACTERS } from "../data/characters";
import { GuessMode } from "../game/GuessMode";
import { ATTRIBUTES, compare } from "../lib/compare";

/** Guess the character from attribute feedback. */
export function ClassicMode() {
  return (
    <GuessMode
      mode="classic"
      prompt="Who is today’s character?"
      seed={0x5c1a55}
      puzzles={CHARACTERS}
      options={CHARACTERS}
      answerOf={(c) => c.id}
      about={(c) => ABOUT_CHARACTERS[c.id]!}
      placeholder="Guess a Bible character"
      columns={ATTRIBUTES}
      feedback={compare}
    />
  );
}
