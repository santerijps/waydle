import { describe, expect, test } from "bun:test";
import { ABOUT_BOOKS } from "../src/data/about/books";
import { ABOUT_CHARACTERS } from "../src/data/about/characters";
import { ABOUT_EVENTS } from "../src/data/about/events";
import { ABOUT_FIGURES } from "../src/data/about/figures";
import { PASSAGES } from "../src/data/about/passages";
import { ABOUT_QUOTES, quoteKey } from "../src/data/about/quotes";
import { ABOUT_STORIES } from "../src/data/about/stories";
import { BOOKS } from "../src/data/books";
import { CHARACTERS } from "../src/data/characters";
import { EVENTS } from "../src/data/events";
import { KING_PUZZLES } from "../src/data/kings";
import { PROPHET_PUZZLES } from "../src/data/prophets";
import { QUOTES } from "../src/data/quotes";
import { STORIES } from "../src/data/stories";

/** Keys must match the answers exactly: none missing, none left over. */
function expectCovers(about: Record<string, string>, keys: string[]) {
  expect(Object.keys(about).sort()).toEqual([...new Set(keys)].sort());
  for (const key of keys) {
    const text = about[key] ?? "";
    // A sentence or three: long enough to say something, short enough to read at a glance.
    expect({ key, ok: text.length >= 60 && text.length <= 320 }).toEqual({
      key,
      ok: true,
    });
    expect({ key, ends: /[.!?”]$/.test(text) }).toEqual({ key, ends: true });
  }
}

describe("about notes", () => {
  test("every character has one", () => {
    expectCovers(
      ABOUT_CHARACTERS,
      CHARACTERS.map((c) => c.id),
    );
  });

  test("every king and prophet who isn't a character has one", () => {
    expectCovers(
      ABOUT_FIGURES,
      [...KING_PUZZLES, ...PROPHET_PUZZLES]
        .map((p) => p.figure)
        .filter((id) => !(id in ABOUT_CHARACTERS)),
    );
  });

  test("every king and prophet has passages, in Bible order", () => {
    const ids = [...KING_PUZZLES, ...PROPHET_PUZZLES].map((p) => p.figure);
    expect(Object.keys(PASSAGES).sort()).toEqual([...new Set(ids)].sort());
    const books: readonly string[] = BOOKS;
    // "Book 1; 2–3; 4:5–6; 7:8–9:10"
    const ref = /^(.+?) (\d+(:\d+)?(–\d+(:\d+)?)?(; |$))+$/;
    for (const [id, items] of Object.entries(PASSAGES)) {
      expect({ id, some: items.length > 0 }).toEqual({ id, some: true });
      const order = items.map((i) => books.indexOf(ref.exec(i)?.[1] ?? i));
      expect({ id, known: !order.includes(-1) }).toEqual({ id, known: true });
      expect({ id, order }).toEqual({
        id,
        order: [...new Set(order)].sort((a, b) => a - b),
      });
    }
  });

  test("every quote has one", () => {
    expect(new Set(QUOTES.map(quoteKey)).size).toBe(QUOTES.length);
    expectCovers(ABOUT_QUOTES, QUOTES.map(quoteKey));
  });

  test("every map event has one", () => {
    expectCovers(
      ABOUT_EVENTS,
      EVENTS.map((e) => e.id),
    );
  });

  test("every story has one", () => {
    expectCovers(
      ABOUT_STORIES,
      STORIES.map((s) => s.id),
    );
  });

  test("every book has one", () => {
    expectCovers(ABOUT_BOOKS, [...BOOKS]);
  });
});
