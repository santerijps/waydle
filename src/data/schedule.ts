import { LAUNCH_DATE, type Release } from "../lib/daily";

/**
 * Which items each mode's daily puzzle draws from, and since when.
 *
 * To add content: append items to the END of a data list (never insert,
 * reorder or delete), then add a release here dated today or later with the
 * new total. New items join at the start of the next cycle, so no player's
 * past or current puzzle changes. `bun test` fails until every item is
 * released, as a reminder.
 */
export const SCHEDULE = {
  classic: [{ from: LAUNCH_DATE, count: 91 }],
  quote: [{ from: LAUNCH_DATE, count: 77 }],
  emoji: [{ from: LAUNCH_DATE, count: 91 }],
  map: [{ from: LAUNCH_DATE, count: 50 }],
  story: [{ from: LAUNCH_DATE, count: 54 }],
  book: [{ from: LAUNCH_DATE, count: 56 }],
  king: [{ from: LAUNCH_DATE, count: 22 }],
  prophet: [{ from: LAUNCH_DATE, count: 24 }],
} satisfies Record<string, Release[]>;
