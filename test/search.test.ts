import { describe, expect, test } from "bun:test";
import { CHARACTERS } from "../src/data/characters";
import { findByName, normalize, searchCharacters } from "../src/lib/search";

const ids = (q: string, exclude?: Set<string>) =>
  searchCharacters(CHARACTERS, q, exclude).map((c) => c.id);

describe("normalize", () => {
  test("lowercases and strips accents and punctuation", () => {
    expect(normalize("  Joseph (son of Jacob) ")).toBe("joseph son of jacob");
    expect(normalize("Élie")).toBe("elie");
  });
});

describe("searchCharacters", () => {
  test("empty query gives nothing", () => {
    expect(ids("")).toEqual([]);
    expect(ids("   ")).toEqual([]);
  });

  test("matches name prefixes", () => {
    expect(ids("mos")).toEqual(["moses"]);
  });

  test("matches aliases", () => {
    expect(ids("cephas")).toEqual(["peter"]);
    expect(ids("abram")).toContain("abraham");
  });

  test("matches later words, ranked after full-name prefixes", () => {
    const result = ids("john");
    expect(result.slice(0, 2).sort()).toEqual([
      "john-the-apostle",
      "john-the-baptist",
    ]);
  });

  test("leaves out characters already guessed", () => {
    expect(ids("mos", new Set(["moses"]))).toEqual([]);
  });

  test("respects the limit", () => {
    expect(searchCharacters(CHARACTERS, "a", new Set(), 3)).toHaveLength(3);
  });
});

describe("findByName", () => {
  test("finds by exact name or alias, ignoring case", () => {
    expect(findByName(CHARACTERS, "DAVID")?.id).toBe("david");
    expect(findByName(CHARACTERS, "saul of tarsus")?.id).toBe("paul");
    expect(findByName(CHARACTERS, "dav")).toBeUndefined();
  });
});
