export interface Stats {
  played: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  /** Day number of the last win, used to keep or reset the streak. */
  lastWinDay: number | null;
  /** guessCounts[n] = number of wins that took n guesses. */
  guessCounts: Record<number, number>;
}

export interface DayState {
  day: number;
  guesses: string[];
  won: boolean;
}

export const EMPTY_STATS: Stats = {
  played: 0,
  wins: 0,
  currentStreak: 0,
  maxStreak: 0,
  lastWinDay: null,
  guessCounts: {},
};

/** Record a win on `day` after `guessCount` guesses. Classic mode has no losses. */
export function recordWin(
  stats: Stats,
  day: number,
  guessCount: number,
): Stats {
  if (stats.lastWinDay === day) return stats;
  const currentStreak =
    stats.lastWinDay === day - 1 ? stats.currentStreak + 1 : 1;
  return {
    played: stats.played + 1,
    wins: stats.wins + 1,
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    lastWinDay: day,
    guessCounts: {
      ...stats.guessCounts,
      [guessCount]: (stats.guessCounts[guessCount] ?? 0) + 1,
    },
  };
}

/** The streak to show today: broken if neither today nor yesterday was won. */
export function visibleStreak(stats: Stats, today: number): number {
  return stats.lastWinDay !== null && stats.lastWinDay >= today - 1
    ? stats.currentStreak
    : 0;
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function load<T>(store: KeyValueStore, key: string, fallback: T): T {
  try {
    const raw = store.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(store: KeyValueStore, key: string, value: unknown): void {
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked (private mode): the game still works, it just won't remember.
  }
}
