import { useEffect, useMemo, useState } from "preact/hooks";
import { dailyIndex, dayNumber } from "../lib/daily";
import {
  EMPTY_STATS,
  load,
  recordLoss,
  recordWin,
  save,
  type DayState,
} from "../lib/stats";

export interface DailyGame {
  today: number;
  /** Index of today's puzzle in the mode's list. */
  index: number;
  guesses: string[];
  won: boolean;
  lost: boolean;
  done: boolean;
  /** Record a guess. `value` is what gets stored (an id, or coordinates). */
  guess(value: string, correct: boolean): void;
}

/**
 * Today's puzzle for one mode, with the player's guesses kept in
 * localStorage under `<mode>:day` and stats under `<mode>:stats`.
 */
export function useDailyGame(opts: {
  mode: string;
  size: number;
  seed: number;
  maxGuesses?: number;
}): DailyGame {
  const { mode, size, seed, maxGuesses = Infinity } = opts;
  const stateKey = `${mode}:day`;
  const statsKey = `${mode}:stats`;
  const today = useMemo(() => dayNumber(new Date()), []);
  const index = useMemo(
    () => dailyIndex(today, size, seed),
    [today, size, seed],
  );

  const [state, setState] = useState<DayState>(() => {
    const saved = load<DayState | null>(localStorage, stateKey, null);
    return saved?.day === today
      ? saved
      : { day: today, guesses: [], won: false };
  });
  useEffect(() => save(localStorage, stateKey, state), [stateKey, state]);

  const lost = !state.won && state.guesses.length >= maxGuesses;
  const done = state.won || lost;

  function guess(value: string, correct: boolean) {
    if (done) return;
    const guesses = [...state.guesses, value];
    setState({ day: today, guesses, won: correct });
    const stats = load(localStorage, statsKey, EMPTY_STATS);
    if (correct)
      save(localStorage, statsKey, recordWin(stats, today, guesses.length));
    else if (guesses.length >= maxGuesses)
      save(localStorage, statsKey, recordLoss(stats, today));
  }

  return {
    today,
    index,
    guesses: state.guesses,
    won: state.won,
    lost,
    done,
    guess,
  };
}
