import { useEffect, useMemo, useState } from "preact/hooks";
import { SCHEDULE } from "../data/schedule";
import { dayNumber, scheduledIndex } from "../lib/daily";
import {
  EMPTY_STATS,
  load,
  recordLoss,
  recordWin,
  save,
  storageKey,
  type DayState,
} from "../lib/stats";

export type Mode = keyof typeof SCHEDULE;

export interface DailyGame {
  today: number;
  /** Index of today's puzzle in the mode's list. */
  index: number;
  guesses: string[];
  won: boolean;
  /** Out of guesses, or gave up. */
  lost: boolean;
  gaveUp: boolean;
  done: boolean;
  /** Whether the player may give up now. */
  canGiveUp: boolean;
  /** Record a guess. `value` is what gets stored (an id, or coordinates). */
  guess(value: string, correct: boolean): void;
  /** End the game as a loss and show the answer. */
  giveUp(): void;
}

/**
 * Today's puzzle for one mode, with the player's guesses kept in
 * localStorage under `waydle:<mode>:day` and stats under `waydle:<mode>:stats`.
 */
export function useDailyGame(opts: {
  mode: Mode;
  seed: number;
  maxGuesses?: number;
  /** Guesses needed before the player may give up. */
  giveUpAfter: number;
}): DailyGame {
  const { mode, seed, maxGuesses = Infinity, giveUpAfter } = opts;
  const stateKey = storageKey(mode, "day");
  const statsKey = storageKey(mode, "stats");
  const today = useMemo(() => dayNumber(new Date()), []);
  const index = useMemo(
    () => scheduledIndex(today, SCHEDULE[mode], seed),
    [today, mode, seed],
  );

  const [state, setState] = useState<DayState>(() => {
    const saved = load<DayState | null>(localStorage, stateKey, null);
    // A saved game only counts if it was for this exact puzzle.
    return saved?.day === today && saved.puzzle === index
      ? saved
      : { day: today, puzzle: index, guesses: [], won: false };
  });
  useEffect(() => save(localStorage, stateKey, state), [stateKey, state]);

  const gaveUp = !state.won && state.gaveUp === true;
  const lost = gaveUp || (!state.won && state.guesses.length >= maxGuesses);
  const done = state.won || lost;

  function guess(value: string, correct: boolean) {
    if (done) return;
    const guesses = [...state.guesses, value];
    setState({ day: today, puzzle: index, guesses, won: correct });
    const stats = load(localStorage, statsKey, EMPTY_STATS);
    if (correct)
      save(localStorage, statsKey, recordWin(stats, today, guesses.length));
    else if (guesses.length >= maxGuesses)
      save(localStorage, statsKey, recordLoss(stats, today));
  }

  function giveUp() {
    if (done || state.guesses.length < giveUpAfter) return;
    setState({ ...state, gaveUp: true });
    const stats = load(localStorage, statsKey, EMPTY_STATS);
    save(localStorage, statsKey, recordLoss(stats, today));
  }

  return {
    today,
    index,
    guesses: state.guesses,
    won: state.won,
    lost,
    gaveUp,
    done,
    canGiveUp: !done && state.guesses.length >= giveUpAfter,
    guess,
    giveUp,
  };
}
