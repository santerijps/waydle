const MS_PER_DAY = 86_400_000;

/** Puzzle #1 is on this day. Every mode's first release starts here. */
export const LAUNCH_DATE = "2026-12-15";

/** Days since 1970-01-01 for the player's local calendar date, so puzzles reset at local midnight. */
export function dayNumber(date: Date): number {
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY,
  );
}

export function puzzleNumber(date: Date): number {
  return dayNumber(date) - isoDay(LAUNCH_DATE) + 1;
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

/** Day number of an ISO date such as "2026-12-15". */
export function isoDay(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!) / MS_PER_DAY;
}

/**
 * From day `from` (ISO date), the first `count` items of a list are in play.
 * A mode's releases only ever grow: add a new release, never edit an old one.
 */
export interface Release {
  from: string;
  count: number;
}

/**
 * Index of the day's answer. Days run in cycles: each cycle shuffles the
 * items in play when it starts and uses each one once. A new release joins
 * at the next cycle, so adding content never changes today or any earlier day.
 * The first day of a cycle is never the same item as the day before.
 * Days before the first release get the first day's puzzle.
 */
export function scheduledIndex(
  day: number,
  releases: readonly Release[],
  seed: number,
): number {
  const first = releases[0];
  if (!first) throw new Error("scheduledIndex needs at least one release");
  const starts = releases.map((r) => ({ day: isoDay(r.from), count: r.count }));
  const inPlay = (d: number) =>
    starts.reduce((n, r) => (r.day <= d ? r.count : n), first.count);

  const target = Math.max(day, starts[0]!.day);
  let cycleStart = starts[0]!.day;
  let previousLast = -1;
  for (let cycle = 0; ; cycle++) {
    const n = inPlay(cycleStart);
    if (n <= 0) throw new Error("a release must have at least one item");
    const order = seededOrder(n, seed + cycle);
    if (n > 1 && order[0] === previousLast)
      [order[0], order[1]] = [order[1]!, order[0]!];
    if (target < cycleStart + n) return order[target - cycleStart]!;
    previousLast = order[n - 1]!;
    cycleStart += n;
  }
}
