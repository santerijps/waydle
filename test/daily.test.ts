import { describe, expect, test } from "bun:test";
import {
  isoDay,
  dayNumber,
  mulberry32,
  puzzleNumber,
  scheduledIndex,
  seededOrder,
  type Release,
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

describe("scheduledIndex", () => {
  const LAUNCH = "2027-01-01";
  const launch = isoDay(LAUNCH);
  const one = (count: number): Release[] => [{ from: LAUNCH, count }];
  const days = (releases: Release[], from: number, to: number) =>
    Array.from({ length: to - from }, (_, i) =>
      scheduledIndex(from + i, releases, 7),
    );

  test("isoDay matches dayNumber", () => {
    expect(isoDay("2026-12-15")).toBe(dayNumber(new Date(2026, 11, 15, 9)));
  });

  test("each cycle uses every item exactly once", () => {
    const run = days(one(10), launch, launch + 30);
    for (let c = 0; c < 3; c++)
      expect(new Set(run.slice(c * 10, c * 10 + 10)).size).toBe(10);
  });

  test("never repeats an item on consecutive days", () => {
    const run = days(one(5), launch, launch + 500);
    for (let i = 1; i < run.length; i++) expect(run[i]).not.toBe(run[i - 1]);
  });

  test("a new release never changes today or earlier days", () => {
    const before = one(10);
    // Released mid-cycle (day 14 is inside the second cycle, days 10-19).
    const after: Release[] = [...before, { from: "2027-01-15", count: 25 }];
    const today = isoDay("2027-01-15");
    expect(days(after, launch, today + 1)).toEqual(
      days(before, launch, today + 1),
    );
    // The rest of the current cycle is unchanged too.
    expect(days(after, launch, launch + 20)).toEqual(
      days(before, launch, launch + 20),
    );
  });

  test("new items join at the next cycle", () => {
    const releases: Release[] = [
      { from: LAUNCH, count: 10 },
      { from: "2027-01-15", count: 25 },
    ];
    const nextCycle = days(releases, launch + 20, launch + 45);
    expect(new Set(nextCycle).size).toBe(25);
    expect(Math.max(...days(releases, launch, launch + 20))).toBeLessThan(10);
  });

  test("days before launch get the first puzzle", () => {
    expect(scheduledIndex(launch - 100, one(10), 7)).toBe(
      scheduledIndex(launch, one(10), 7),
    );
  });

  test("different seeds give different orders", () => {
    expect(days(one(20), launch, launch + 20)).not.toEqual(
      Array.from({ length: 20 }, (_, i) =>
        scheduledIndex(launch + i, one(20), 8),
      ),
    );
  });

  test("rejects an empty schedule or an empty release", () => {
    expect(() => scheduledIndex(launch, [], 1)).toThrow();
    expect(() => scheduledIndex(launch, one(0), 1)).toThrow();
  });
});
