const MS_PER_DAY = 86_400_000;

/** Puzzle #1 is on this day. */
export const LAUNCH_DATE = { year: 2026, month: 12, day: 15 };

/** Days since 1970-01-01 for the player's local calendar date, so puzzles reset at local midnight. */
export function dayNumber(date: Date): number {
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY,
  );
}

export function puzzleNumber(date: Date): number {
  const launch =
    Date.UTC(LAUNCH_DATE.year, LAUNCH_DATE.month - 1, LAUNCH_DATE.day) /
    MS_PER_DAY;
  return dayNumber(date) - launch + 1;
}

/** Small seeded PRNG (mulberry32). Returns floats in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

/** Fisher–Yates shuffle of 0..n-1 with a fixed seed. */
export function seededOrder(n: number, seed: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  const random = mulberry32(seed);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

/**
 * Index of the day's answer in a list of n items. Each run of n days uses
 * every item once, in an order that changes from run to run.
 * Adding items to the list changes the schedule.
 */
export function dailyIndex(day: number, n: number, seed: number): number {
  if (n <= 0) throw new Error("dailyIndex needs a non-empty list");
  const cycle = Math.floor(day / n);
  return seededOrder(n, seed + cycle)[day - cycle * n]!;
}
