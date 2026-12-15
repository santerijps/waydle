import { expect, test } from "bun:test";
import { shareText } from "../src/lib/share";

test("win with feedback rows", () => {
  expect(
    shareText({
      appName: "App",
      mode: "Classic",
      puzzle: 3,
      rows: [
        ["wrong", "partial"],
        ["correct", "correct"],
      ],
      won: true,
      guessCount: 2,
    }),
  ).toBe("App Classic #3: 2 guesses\n🟥🟨\n🟩🟩");
});

test("single guess and loss wording", () => {
  const base = { appName: "App", mode: "Map", puzzle: 1, rows: [] };
  expect(shareText({ ...base, won: true, guessCount: 1 })).toBe(
    "App Map #1: 1 guess",
  );
  expect(shareText({ ...base, won: false, guessCount: 5 })).toBe(
    "App Map #1: not solved",
  );
});
