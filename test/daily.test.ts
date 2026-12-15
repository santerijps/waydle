import { describe, expect, test } from "bun:test";
import {
  dailyIndex,
  dayNumber,
  mulberry32,
  puzzleNumber,
  seededOrder,
} from "../src/lib/daily";

describe("dayNumber", () => {
  test("uses the local calendar date, ignoring the time of day", () => {
    const morning = new Date(2026, 11, 15, 0, 1);
    const night = new Date(2026, 11, 15, 23, 59);
    expect(dayNumber(morning)).toBe(dayNumber(night));
    expect(dayNumber(new Date(2026, 11, 16, 0, 0))).toBe(dayNumber(night) + 1);
  });

  test("counts across month and year ends", () => {
    expect(
      dayNumber(new Date(2027, 0, 1)) - dayNumber(new Date(2026, 11, 31)),
    ).toBe(1);
  });
});

describe("puzzleNumber", () => {
  test("launch day is puzzle 1", () => {
    expect(puzzleNumber(new Date(2026, 11, 15, 12))).toBe(1);
    expect(puzzleNumber(new Date(2026, 11, 16, 12))).toBe(2);
  });
});

describe("mulberry32", () => {
  test("is deterministic and in [0, 1)", () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    for (let i = 0; i < 1000; i++) {
      const x = a();
      expect(x).toBe(b());
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
  });
});

describe("seededOrder", () => {
  test("is a permutation and stable for a seed", () => {
    const order = seededOrder(50, 7);
    expect([...order].sort((x, y) => x - y)).toEqual(
      Array.from({ length: 50 }, (_, i) => i),
    );
    expect(seededOrder(50, 7)).toEqual(order);
    expect(seededOrder(50, 8)).not.toEqual(order);
  });
});

describe("dailyIndex", () => {
  test("uses every item once per cycle", () => {
    const n = 50;
    const start = dayNumber(new Date(2026, 11, 15));
    for (const cycleStart of [start - (start % n), start - (start % n) + n]) {
      const seen = new Set<number>();
      for (let d = cycleStart; d < cycleStart + n; d++)
        seen.add(dailyIndex(d, n, 123));
      expect(seen.size).toBe(n);
    }
  });

  test("is the same for everyone on the same day", () => {
    expect(dailyIndex(20_000, 50, 123)).toBe(dailyIndex(20_000, 50, 123));
  });

  test("rejects an empty list", () => {
    expect(() => dailyIndex(1, 0, 1)).toThrow();
  });
});
