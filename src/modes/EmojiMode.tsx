import { ABOUT_CHARACTERS } from "../data/about/characters";
import { CHARACTERS } from "../data/characters";
import { EMOJI_PUZZLES } from "../data/emojis";
import { GuessMode } from "../game/GuessMode";

/** Guess the character from emojis; each wrong guess shows one more. */
export function EmojiMode() {
  return (
    <GuessMode
      mode="emoji"
      prompt="Which character is this?"
      seed={0xe30f1}
      puzzles={EMOJI_PUZZLES}
      options={CHARACTERS}
      answerOf={(p) => p.character}
      about={(p) => ABOUT_CHARACTERS[p.character]!}
      placeholder="Guess a Bible character"
      clue={(p, wrong, done) => (
        <p class="emojis" aria-label="Emoji clue">
          {p.emojis.slice(0, done ? p.emojis.length : wrong + 1).join(" ")}
        </p>
      )}
    />
  );
}
