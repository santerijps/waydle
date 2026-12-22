import { describe, expect, test } from "bun:test";
import { BOOKS } from "../src/data/books";
import { CHARACTERS } from "../src/data/characters";
import { EMOJI_PUZZLES } from "../src/data/emojis";
import { EVENTS } from "../src/data/events";
import { SCRIPTURE_KINDS } from "../src/data/figures";
import { KING_PUZZLES, KINGS } from "../src/data/kings";
import { PROPHET_PUZZLES, PROPHETS } from "../src/data/prophets";
import { QUOTES } from "../src/data/quotes";
import { PLACES, placeByName } from "../src/data/places";
import { STORIES } from "../src/data/stories";
import { SCHEDULE } from "../src/data/schedule";
import { VERSES } from "../src/data/verses";
import { isoDay, LAUNCH_DATE } from "../src/lib/daily";
import { distanceKm } from "../src/lib/geo";
import { normalize } from "../src/lib/search";

const characterIds = new Set(CHARACTERS.map((c) => c.id));
const REF = /^\d+:\d+(–\d+)?$/;

function unique<T>(items: T[]): boolean {
  return new Set(items).size === items.length;
}

/**
 * World English Bible text for every referenced verse, fetched from
 * bible-api.com. Quotes and verses must be excerpts of it, so the game never
 * shows wording the WEB doesn't have.
 */
const WEB: Record<string, string> = await Bun.file(
  `${import.meta.dir}/fixtures/web.json`,
).json();

function expectWebExcerpt(book: string, ref: string, text: string) {
  const key = `${book} ${ref.replace("–", "-")}`;
  const source = WEB[key];
  expect({ key, found: source !== undefined }).toEqual({ key, found: true });
  expect({
    key,
    excerpt: normalize(source ?? "").includes(normalize(text)),
  }).toEqual({
    key,
    excerpt: true,
  });
}

describe("World English Bible text", () => {
  test("every quote is an excerpt of its verse", () => {
    for (const q of QUOTES) expectWebExcerpt(q.book, q.ref, q.text);
  });

  test("every Book-mode verse is an excerpt of its verse", () => {
    for (const v of VERSES) expectWebExcerpt(v.book, v.ref, v.text);
  });
});

describe.each([
  ["king", KING_PUZZLES, KINGS],
  ["prophet", PROPHET_PUZZLES, PROPHETS],
] as const)("%s puzzles", (_, puzzles, figures) => {
  const clues = puzzles.flatMap((p) => p.clues);

  test("figures have unique ids, and a note where names are shared", () => {
    expect(unique(figures.map((f) => f.id))).toBe(true);
    expect(unique(figures.map((f) => `${f.name}|${f.note}`))).toBe(true);
  });

  test("a figure who is also a character has the same name", () => {
    for (const f of figures) {
      const c = CHARACTERS.find((c) => c.id === f.id);
      if (c) expect(normalize(c.name)).toStartWith(normalize(f.name));
    }
  });

  test("one per known figure", () => {
    const ids = figures.map((f) => f.id);
    for (const p of puzzles) expect(ids).toContain(p.figure);
    expect(unique(puzzles.map((p) => p.figure))).toBe(true);
  });

  test("five clues of at least three kinds, none repeated", () => {
    for (const p of puzzles) {
      expect(p.clues).toHaveLength(5);
      const kinds = new Set(p.clues.map((c) => c.kind)).size;
      expect({ id: p.figure, ok: kinds >= 3 }).toEqual({
        id: p.figure,
        ok: true,
      });
    }
    expect(unique(clues.map((c) => c.text))).toBe(true);
  });

  test("no clue names its answer", () => {
    for (const p of puzzles) {
      const { name, aliases = [] } = figures.find((f) => f.id === p.figure)!;
      for (const c of p.clues)
        for (const n of [name, ...aliases])
          expect(` ${normalize(c.text)} `).not.toContain(` ${normalize(n)} `);
    }
  });

  test("scripture clues are excerpts of their verse", () => {
    for (const c of clues) {
      expect(BOOKS.some((b) => c.ref.startsWith(b))).toBe(true);
      if (!SCRIPTURE_KINDS.has(c.kind)) continue;
      const [, book, ref] = c.ref.match(/^(.+) (\d+:\d+)$/)!;
      for (const part of c.text.split("…")) expectWebExcerpt(book!, ref!, part);
    }
  });
});

describe("quotes", () => {
  test("every speaker is a known character", () => {
    for (const q of QUOTES) expect(characterIds).toContain(q.speaker);
  });

  test("references are chapter:verse in a real book", () => {
    for (const q of QUOTES) {
      expect(BOOKS).toContain(q.book);
      expect(q.ref).toMatch(REF);
    }
  });

  test("no duplicate quotes", () => {
    expect(unique(QUOTES.map((q) => q.text))).toBe(true);
  });
});

describe("emoji puzzles", () => {
  test("one per known character, at least three emojis each", () => {
    const ids = EMOJI_PUZZLES.map((p) => p.character);
    expect(unique(ids)).toBe(true);
    for (const p of EMOJI_PUZZLES) {
      expect(characterIds).toContain(p.character);
      expect(p.emojis.length).toBeGreaterThanOrEqual(3);
    }
  });

  test("no two puzzles start with the same first two emojis", () => {
    const starts = EMOJI_PUZZLES.map((p) => p.emojis.slice(0, 2).join(""));
    expect(unique(starts)).toBe(true);
  });
});

describe("stories", () => {
  test("ids, names and aliases are unique", () => {
    expect(unique(STORIES.map((s) => s.id))).toBe(true);
    const names = STORIES.flatMap((s) =>
      [s.name, ...(s.aliases ?? [])].map(normalize),
    );
    expect(unique(names)).toBe(true);
  });

  test("each has at least three distinct clues and a reference", () => {
    for (const s of STORIES) {
      expect(s.clues.length).toBeGreaterThanOrEqual(3);
      expect(unique(s.clues)).toBe(true);
      expect(BOOKS.some((b) => s.ref.startsWith(b))).toBe(true);
    }
  });
});

describe("verses", () => {
  test("real books, valid references, no duplicates", () => {
    for (const v of VERSES) {
      expect(BOOKS).toContain(v.book);
      expect(v.ref).toMatch(REF);
    }
    expect(unique(VERSES.map((v) => `${v.book} ${v.ref}`))).toBe(true);
  });
});

describe("map events", () => {
  test("unique ids and references to real books", () => {
    expect(unique(EVENTS.map((e) => e.id))).toBe(true);
    for (const e of EVENTS)
      expect(BOOKS.some((b) => e.ref.startsWith(b))).toBe(true);
  });

  test("coordinates fall in the Mediterranean and Near East", () => {
    for (const e of EVENTS) {
      expect(e.lat).toBeGreaterThan(29);
      expect(e.lat).toBeLessThan(42);
      expect(e.lng).toBeGreaterThan(12);
      expect(e.lng).toBeLessThan(50);
    }
  });
});

describe("schedule", () => {
  const lists: Record<keyof typeof SCHEDULE, readonly unknown[]> = {
    classic: CHARACTERS,
    quote: QUOTES,
    emoji: EMOJI_PUZZLES,
    map: EVENTS,
    story: STORIES,
    book: VERSES,
    king: KING_PUZZLES,
    prophet: PROPHET_PUZZLES,
  };

  for (const [mode, releases] of Object.entries(SCHEDULE)) {
    test(`${mode}: releases start at launch, only grow, and cover every item`, () => {
      expect(releases[0]!.from).toBe(LAUNCH_DATE);
      for (let i = 1; i < releases.length; i++) {
        expect(isoDay(releases[i]!.from)).toBeGreaterThan(
          isoDay(releases[i - 1]!.from),
        );
        expect(releases[i]!.count).toBeGreaterThan(releases[i - 1]!.count);
      }
      // If this fails after adding content, add a release in src/data/schedule.ts.
      expect(releases.at(-1)!.count).toBe(
        lists[mode as keyof typeof SCHEDULE].length,
      );
    });
  }
});

describe("map places", () => {
  test("names are unique and coordinates are in the map area", () => {
    expect(new Set(PLACES.map((p) => p.name)).size).toBe(PLACES.length);
    for (const p of PLACES) {
      expect(p.lat).toBeGreaterThan(24);
      expect(p.lat).toBeLessThan(42);
      expect(p.lng).toBeGreaterThan(12);
      expect(p.lng).toBeLessThan(50);
    }
  });
  test("no place is listed twice under different names", () => {
    for (let i = 0; i < PLACES.length; i++)
      for (let j = i + 1; j < PLACES.length; j++)
        expect(distanceKm(PLACES[i]!, PLACES[j]!)).toBeGreaterThan(2);
  });
  test("every map event's answer is a dot on the map", () => {
    // Guesses can only be dots, so an answer that isn't one can't be found.
    const missing = EVENTS.filter((e) => !placeByName(e.site)).map(
      (e) => `${e.id}: ${e.site}`,
    );
    expect(missing).toEqual([]);
  });
  test("an event sits exactly on its dot", () => {
    for (const e of EVENTS) {
      const dot = placeByName(e.site)!;
      expect([e.lat, e.lng]).toEqual([dot.lat, dot.lng]);
    }
  });
});
