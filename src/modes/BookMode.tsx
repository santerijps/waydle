import { ABOUT_BOOKS } from "../data/about/books";
import { BOOK_OPTIONS } from "../data/books";
import { VERSES } from "../data/verses";
import { GuessMode } from "../game/GuessMode";
import { BOOK_COLUMNS, compareBooks } from "../lib/compare";

/** Guess which book of the Bible a verse comes from. */
export function BookMode() {
  return (
    <GuessMode
      mode="book"
      prompt="Which book is this verse from?"
      seed={0xb00c}
      puzzles={VERSES}
      options={BOOK_OPTIONS}
      answerOf={(v) => v.book}
      about={(v) => ABOUT_BOOKS[v.book]}
      placeholder="Guess the book"
      reveal={(v) => `${v.book} ${v.ref}`}
      clue={(v) => <blockquote>{v.text}</blockquote>}
      columns={BOOK_COLUMNS}
      feedback={compareBooks}
    />
  );
}
