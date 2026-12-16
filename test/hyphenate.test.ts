import { describe, expect, test } from "bun:test";
import { BOOKS } from "../src/data/books";
import { CHARACTERS } from "../src/data/characters";
import { hyphenate, missingBreaks, SOFT_HYPHEN } from "../src/lib/hyphenate";

/** Soft hyphens are invisible, so tests compare with them shown as "-". */
const shown = (name: string) => hyphenate(name).replaceAll(SOFT_HYPHEN, "-");

const NAMES = [...BOOKS, ...CHARACTERS.map((c) => c.name)];

describe("hyphenate", () => {
  test("adds soft hyphens to long words only", () => {
    expect(shown("Deuteronomy")).toBe("Deu-ter-on-omy");
    expect(shown("1 Thessalonians")).toBe("1 Thes-sa-lo-nians");
    expect(shown("Ruth")).toBe("Ruth");
  });

  test("never changes the letters", () => {
    for (const name of NAMES)
      expect(hyphenate(name).replaceAll(SOFT_HYPHEN, "")).toBe(name);
  });

  // Names shown in the narrow name tile (Classic and Book). A new long word
  // needs an entry in BREAKS in src/lib/hyphenate.ts.
  test("every long word in a name tile has break points", () => {
    expect(NAMES.flatMap(missingBreaks)).toEqual([]);
  });
});
