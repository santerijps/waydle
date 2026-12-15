import { describe, expect, test } from "bun:test";
import {
  EMPTY_STATS,
  load,
  recordLoss,
  recordWin,
  save,
  storageKey,
  visibleStreak,
  type KeyValueStore,
} from "../src/lib/stats";

describe("recordWin", () => {
  test("first win starts a streak", () => {
    const s = recordWin(EMPTY_STATS, 100, 3);
    expect(s).toMatchObject({
      played: 1,
      wins: 1,
      currentStreak: 1,
      maxStreak: 1,
      lastWinDay: 100,
    });
    expect(s.guessCounts).toEqual({ 3: 1 });
  });

  test("consecutive days extend the streak, a gap resets it", () => {
    let s = recordWin(EMPTY_STATS, 100, 3);
    s = recordWin(s, 101, 2);
    s = recordWin(s, 102, 2);
    expect(s.currentStreak).toBe(3);
    s = recordWin(s, 105, 4);
    expect(s.currentStreak).toBe(1);
    expect(s.maxStreak).toBe(3);
    expect(s.guessCounts).toEqual({ 2: 2, 3: 1, 4: 1 });
  });

  test("winning the same day twice counts once", () => {
    const s = recordWin(EMPTY_STATS, 100, 3);
    expect(recordWin(s, 100, 1)).toBe(s);
  });

  test("does not mutate its input", () => {
    recordWin(EMPTY_STATS, 100, 3);
    expect(EMPTY_STATS.played).toBe(0);
    expect(EMPTY_STATS.guessCounts).toEqual({});
  });
});

describe("recordLoss", () => {
  test("counts as played and breaks the streak", () => {
    const s = recordLoss(recordWin(EMPTY_STATS, 100, 2), 101);
    expect(s).toMatchObject({ played: 2, wins: 1, currentStreak: 0 });
    expect(s.maxStreak).toBe(1);
  });

  test("a day can't be both lost and won", () => {
    const lost = recordLoss(EMPTY_STATS, 100);
    expect(recordWin(lost, 100, 3)).toBe(lost);
    const won = recordWin(EMPTY_STATS, 100, 3);
    expect(recordLoss(won, 100)).toBe(won);
  });

  test("a win after a loss starts a new streak", () => {
    const s = recordWin(recordLoss(recordWin(EMPTY_STATS, 99, 1), 100), 101, 1);
    expect(s.currentStreak).toBe(1);
  });
});

describe("visibleStreak", () => {
  const s = recordWin(recordWin(EMPTY_STATS, 100, 1), 101, 1);
  test("kept on the win day and the next day", () => {
    expect(visibleStreak(s, 101)).toBe(2);
    expect(visibleStreak(s, 102)).toBe(2);
  });
  test("broken after a missed day", () => {
    expect(visibleStreak(s, 103)).toBe(0);
  });
});

describe("load and save", () => {
  function memoryStore(): KeyValueStore & { data: Map<string, string> } {
    const data = new Map<string, string>();
    return {
      data,
      getItem: (k) => data.get(k) ?? null,
      setItem: (k, v) => void data.set(k, v),
    };
  }

  test("round-trips values", () => {
    const store = memoryStore();
    save(store, "k", { a: 1 });
    expect(load<{ a: number } | null>(store, "k", null)).toEqual({ a: 1 });
  });

  test("falls back on missing or corrupt data", () => {
    const store = memoryStore();
    expect(load(store, "missing", 5)).toBe(5);
    store.data.set("bad", "{not json");
    expect(load(store, "bad", 5)).toBe(5);
  });

  test("save swallows storage errors", () => {
    const failing: KeyValueStore = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(() => save(failing, "k", 1)).not.toThrow();
  });
});

describe("storageKey", () => {
  test("prefixes every key with waydle:", () => {
    expect(storageKey("classic", "day")).toBe("waydle:classic:day");
    expect(storageKey("map", "stats")).toBe("waydle:map:stats");
  });
});
