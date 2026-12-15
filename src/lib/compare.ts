import {
  bookIndex,
  sectionOf,
  testamentOf,
  type BookName,
} from "../data/books";
import { ERAS, type Character } from "../data/types";

export type Status = "correct" | "partial" | "wrong";
/** Where the answer lies relative to the guess. */
export type Direction = "earlier" | "later";

export interface Column {
  key: string;
  label: string;
}

/** One feedback cell in a guess row. */
export interface Cell {
  key: string;
  label: string;
  value: string;
  status: Status;
  direction?: Direction;
}

export const ATTRIBUTES = [
  { key: "gender", label: "Gender" },
  { key: "testament", label: "Testament" },
  { key: "roles", label: "Role" },
  { key: "people", label: "Tribe / people" },
  { key: "era", label: "Era" },
  { key: "firstBook", label: "First book" },
  { key: "places", label: "Places" },
] as const;

export type AttributeKey = (typeof ATTRIBUTES)[number]["key"];

function exact(a: string, b: string): Status {
  return a === b ? "correct" : "wrong";
}

function overlap(guess: readonly string[], answer: readonly string[]): Status {
  const shared = guess.filter((x) => answer.includes(x)).length;
  if (shared === 0) return "wrong";
  if (shared === guess.length && shared === answer.length) return "correct";
  return "partial";
}

function ordered(
  guess: number,
  answer: number,
): Pick<Cell, "status" | "direction"> {
  if (guess === answer) return { status: "correct" };
  return { status: "wrong", direction: answer < guess ? "earlier" : "later" };
}

/** Compare a guess with the answer, one cell per attribute, in ATTRIBUTES order. */
export function compare(guess: Character, answer: Character): Cell[] {
  return ATTRIBUTES.map(({ key, label }): Cell => {
    switch (key) {
      case "gender":
        return {
          key,
          label,
          value: guess.gender,
          status: exact(guess.gender, answer.gender),
        };
      case "testament":
        return {
          key,
          label,
          value: guess.testament,
          status: exact(guess.testament, answer.testament),
        };
      case "people":
        return {
          key,
          label,
          value: guess.people,
          status: exact(guess.people, answer.people),
        };
      case "roles":
        return {
          key,
          label,
          value: guess.roles.join(", "),
          status: overlap(guess.roles, answer.roles),
        };
      case "places":
        return {
          key,
          label,
          value: guess.places.join(", "),
          status: overlap(guess.places, answer.places),
        };
      case "era":
        return {
          key,
          label,
          value: guess.era,
          ...ordered(ERAS.indexOf(guess.era), ERAS.indexOf(answer.era)),
        };
      case "firstBook":
        return {
          key,
          label,
          value: guess.firstBook,
          ...ordered(bookIndex(guess.firstBook), bookIndex(answer.firstBook)),
        };
    }
  });
}

export const BOOK_COLUMNS = [
  { key: "testament", label: "Testament" },
  { key: "section", label: "Section" },
  { key: "order", label: "Order" },
] as const;

/** Compare a guessed book with the answer: testament, section, and canonical order. */
export function compareBooks(
  guess: { id: BookName },
  answer: { id: BookName },
): Cell[] {
  const g = guess.id;
  const a = answer.id;
  const position = bookIndex(g) + 1;
  return [
    {
      key: "testament",
      label: "Testament",
      value: testamentOf(g),
      status: exact(testamentOf(g), testamentOf(a)),
    },
    {
      key: "section",
      label: "Section",
      value: sectionOf(g),
      status: exact(sectionOf(g), sectionOf(a)),
    },
    {
      key: "order",
      label: "Order",
      value: `#${position}`,
      ...ordered(bookIndex(g), bookIndex(a)),
    },
  ];
}
