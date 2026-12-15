import { describe, expect, test } from "bun:test";
import { CHARACTERS } from "../src/data/characters";
import type { Character } from "../src/data/types";
import { ATTRIBUTES, compare, type AttributeKey } from "../src/lib/compare";

function get(id: string): Character {
  const c = CHARACTERS.find((x) => x.id === id);
  if (!c) throw new Error(`no character ${id}`);
  return c;
}

function cell(guess: string, answer: string, key: AttributeKey) {
  return compare(get(guess), get(answer)).find((c) => c.key === key)!;
}

describe("compare", () => {
  test("returns one cell per attribute, in order", () => {
    const cells = compare(get("moses"), get("paul"));
    expect(cells.map((c) => c.key)).toEqual(ATTRIBUTES.map((a) => a.key));
  });

  test("guessing the answer is all correct with no arrows", () => {
    for (const c of CHARACTERS) {
      for (const cellResult of compare(c, c)) {
        expect(cellResult.status).toBe("correct");
        expect(cellResult.direction).toBeUndefined();
      }
    }
  });

  test("exact attributes are correct or wrong", () => {
    expect(cell("moses", "aaron", "people").status).toBe("correct");
    expect(cell("moses", "david", "people").status).toBe("wrong");
    expect(cell("moses", "ruth", "gender").status).toBe("wrong");
    expect(cell("moses", "paul", "testament").status).toBe("wrong");
  });

  test("roles: partial when some overlap, correct only when identical", () => {
    // Moses: Prophet, Leader. Elijah: Prophet.
    expect(cell("moses", "elijah", "roles").status).toBe("partial");
    expect(cell("elijah", "elisha", "roles").status).toBe("correct");
    expect(cell("elijah", "saul", "roles").status).toBe("wrong");
  });

  test("places: partial when some overlap", () => {
    // Abraham and Joseph (son of Jacob) both lived in Canaan and Egypt; Abraham also Mesopotamia.
    expect(cell("abraham", "joseph-son-of-jacob", "places").status).toBe(
      "partial",
    );
    expect(cell("abraham", "sarah", "places").status).toBe("correct");
    expect(cell("adam", "paul", "places").status).toBe("wrong");
  });

  test("era arrow points toward the answer", () => {
    expect(cell("paul", "moses", "era")).toMatchObject({
      status: "wrong",
      direction: "earlier",
    });
    expect(cell("moses", "paul", "era")).toMatchObject({
      status: "wrong",
      direction: "later",
    });
    expect(cell("moses", "aaron", "era").direction).toBeUndefined();
  });

  test("first book arrow uses canonical order", () => {
    // Ruth (Ruth) vs David (1 Samuel): 1 Samuel comes after Ruth.
    expect(cell("ruth", "david", "firstBook")).toMatchObject({
      status: "wrong",
      direction: "later",
    });
    expect(cell("lazarus", "martha", "firstBook")).toMatchObject({
      status: "wrong",
      direction: "earlier",
    });
  });
});
