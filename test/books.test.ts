import { describe, expect, test } from "bun:test";
import { BOOK_OPTIONS, BOOKS, sectionOf, testamentOf } from "../src/data/books";
import { compareBooks } from "../src/lib/compare";
import { findByName } from "../src/lib/search";

describe("books", () => {
  test("testament boundary is Malachi / Matthew", () => {
    expect(testamentOf("Malachi")).toBe("Old");
    expect(testamentOf("Matthew")).toBe("New");
  });

  test("sections", () => {
    expect(sectionOf("Genesis")).toBe("Law");
    expect(sectionOf("Deuteronomy")).toBe("Law");
    expect(sectionOf("Esther")).toBe("History");
    expect(sectionOf("Song of Songs")).toBe("Poetry");
    expect(sectionOf("Daniel")).toBe("Major Prophets");
    expect(sectionOf("Malachi")).toBe("Minor Prophets");
    expect(sectionOf("John")).toBe("Gospels");
    expect(sectionOf("Acts")).toBe("History");
    expect(sectionOf("Philemon")).toBe("Paul's Letters");
    expect(sectionOf("Jude")).toBe("General Letters");
    expect(sectionOf("Revelation")).toBe("Prophecy");
  });

  test("every book is an option, and aliases resolve", () => {
    expect(BOOK_OPTIONS.map((b) => b.id)).toEqual([...BOOKS]);
    expect(findByName(BOOK_OPTIONS, "Psalm")?.id).toBe("Psalms");
    expect(findByName(BOOK_OPTIONS, "song of solomon")?.id).toBe(
      "Song of Songs",
    );
  });
});

describe("compareBooks", () => {
  const cells = (g: (typeof BOOKS)[number], a: (typeof BOOKS)[number]) =>
    compareBooks({ id: g }, { id: a });

  test("same book is all correct", () => {
    for (const c of cells("Ruth", "Ruth")) expect(c.status).toBe("correct");
  });

  test("same section, different book", () => {
    const [testament, section, order] = cells("Matthew", "John");
    expect(testament!.status).toBe("correct");
    expect(section!.status).toBe("correct");
    expect(order).toMatchObject({ status: "wrong", direction: "later" });
  });

  test("different testament points earlier", () => {
    const [testament, , order] = cells("Romans", "Genesis");
    expect(testament!.status).toBe("wrong");
    expect(order).toMatchObject({ value: "#45", direction: "earlier" });
  });
});
