import { describe, expect, test } from "bun:test";
import { BOOKS } from "../src/data/books";
import { CHARACTERS } from "../src/data/characters";
import { normalize } from "../src/lib/search";

describe("books", () => {
  test("has the 66 books of the Protestant canon with no duplicates", () => {
    expect(BOOKS).toHaveLength(66);
    expect(new Set(BOOKS).size).toBe(66);
    expect(BOOKS.indexOf("Malachi") + 1).toBe(39);
  });
});

describe("characters", () => {
  test("ids are unique and kebab-case", () => {
    const ids = CHARACTERS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  test("names and aliases don't collide between characters", () => {
    const owner = new Map<string, string>();
    for (const c of CHARACTERS) {
      for (const n of [c.name, ...(c.aliases ?? [])].map(normalize)) {
        expect(owner.get(n) ?? c.id).toBe(c.id);
        owner.set(n, c.id);
      }
    }
  });

  test("list fields are non-empty without duplicates", () => {
    for (const c of CHARACTERS) {
      expect(c.roles.length).toBeGreaterThan(0);
      expect(c.places.length).toBeGreaterThan(0);
      expect(new Set(c.roles).size).toBe(c.roles.length);
      expect(new Set(c.places).size).toBe(c.places.length);
    }
  });

  test("testament agrees with first book", () => {
    const firstNew = BOOKS.indexOf("Matthew");
    for (const c of CHARACTERS) {
      const isNew = BOOKS.indexOf(c.firstBook) >= firstNew;
      expect({ id: c.id, testament: c.testament }).toEqual({
        id: c.id,
        testament: isNew ? "New" : "Old",
      });
    }
  });

  test("no two characters are indistinguishable by their attributes", () => {
    const seen = new Map<string, string>();
    for (const c of CHARACTERS) {
      const key = JSON.stringify([
        c.gender,
        c.testament,
        [...c.roles].sort(),
        c.people,
        c.era,
        c.firstBook,
        [...c.places].sort(),
      ]);
      expect({ id: c.id, sameAs: seen.get(key) }).toEqual({
        id: c.id,
        sameAs: undefined,
      });
      seen.set(key, c.id);
    }
  });
});
