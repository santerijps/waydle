import { ABOUT_QUOTES, quoteKey } from "../data/about/quotes";
import { CHARACTERS } from "../data/characters";
import { QUOTES } from "../data/quotes";
import { GuessMode } from "../game/GuessMode";

/** Wrong guesses before the book, then the full reference, is shown. */
const BOOK_HINT_AFTER = 2;
const REF_HINT_AFTER = 4;

/** Guess who said the quote. */
export function QuoteMode() {
  return (
    <GuessMode
      mode="quote"
      prompt="Who said this?"
      seed={0x9a07e}
      puzzles={QUOTES}
      options={CHARACTERS}
      answerOf={(q) => q.speaker}
      about={(q) => ABOUT_QUOTES[quoteKey(q)]!}
      placeholder="Who said it?"
      reveal={(q) => `${q.book} ${q.ref}`}
      clue={(q, wrong, done) => (
        <>
          <blockquote>{q.text}</blockquote>
          {!done && wrong >= REF_HINT_AFTER ? (
            <p class="hint">
              {q.book} {q.ref}
            </p>
          ) : !done && wrong >= BOOK_HINT_AFTER ? (
            <p class="hint">{q.book}</p>
          ) : null}
        </>
      )}
    />
  );
}
