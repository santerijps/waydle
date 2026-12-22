import type { ComponentChildren } from "preact";
import { useMemo } from "preact/hooks";
import type { Cell, Column, Status } from "../lib/compare";
import type { Named } from "../lib/search";
import { Board } from "./Board";
import { GiveUp } from "./GiveUp";
import { GuessInput } from "./GuessInput";
import { ResultLine } from "./ResultLine";
import { useDailyGame, type Mode } from "./useDailyGame";

/** Guesses before "Give up" appears. By then every clue is showing. */
export const GIVE_UP_AFTER = 5;

/**
 * A daily "guess the name" game: every mode except Map is one of these.
 * Today's puzzle P has one correct option O. Wrong guesses can reveal more
 * of the clue, and can show feedback cells (Classic, Book).
 */
export function GuessMode<P, O extends Named>(props: {
  /** Storage key. */
  mode: Mode;
  seed: number;
  /** The question, e.g. "Who said this?". */
  prompt: string;
  puzzles: readonly P[];
  options: readonly O[];
  answerOf: (puzzle: P) => string;
  placeholder: string;
  /** List every option when the empty guess box is opened. For short lists. */
  browse?: boolean;
  /** The clue, given how many wrong guesses so far and whether the game is over. */
  clue?: (puzzle: P, wrong: number, done: boolean) => ComponentChildren;
  /** Shown once the game is over, e.g. a scripture reference. */
  reveal?: (puzzle: P) => string;
  /** A short note about the answer, shown once the game is over. */
  about: (puzzle: P) => string;
  /** Where the Bible tells about the answer, shown under the name at the end. */
  passages?: (puzzle: P) => readonly string[];
  columns?: readonly Column[];
  feedback?: (guess: O, answer: O) => Cell[];
}) {
  const { puzzles, options, answerOf, columns, feedback } = props;
  const byId = useMemo(() => new Map(options.map((o) => [o.id, o])), [options]);
  const game = useDailyGame({
    mode: props.mode,
    seed: props.seed,
    giveUpAfter: GIVE_UP_AFTER,
  });
  const puzzle = puzzles[game.index]!;
  const answer = byId.get(answerOf(puzzle))!;
  const guessed = new Set(game.guesses);
  const wrong = game.guesses.filter((id) => id !== answer.id).length;

  const rows = game.guesses
    .map((id) => byId.get(id))
    .filter((o): o is O => o !== undefined)
    .map((o) => ({
      key: o.id,
      name: o.name,
      note: o.note,
      status: (o.id === answer.id ? "correct" : "wrong") as Status,
      cells: feedback ? feedback(o, answer) : [],
    }));

  const count = game.guesses.length;
  const plural = count === 1 ? "guess" : "guesses";

  return (
    <section class="game">
      <h2 class="prompt">{props.prompt}</h2>
      {props.clue && (
        <div class="clue">{props.clue(puzzle, wrong, game.done)}</div>
      )}

      {game.done ? (
        <ResultLine about={props.about(puzzle)}>
          <strong>{answer.name}</strong>
          {props.reveal && <> · {props.reveal(puzzle)}</>}
          {props.passages ? (
            <Passages items={props.passages(puzzle)} />
          ) : (
            <br />
          )}
          {game.won
            ? `Solved in ${count} ${plural}.`
            : `You gave up after ${count} ${plural}.`}
        </ResultLine>
      ) : (
        <>
          <GuessInput
            options={options}
            exclude={guessed}
            placeholder={props.placeholder}
            browse={props.browse}
            onPick={(o) => game.guess(o.id, o.id === answer.id)}
          />
          {game.canGiveUp && <GiveUp onGiveUp={game.giveUp} />}
        </>
      )}

      <Board columns={columns} rows={[...rows].reverse()} />
    </section>
  );
}

/** One small line of references. Each stays whole when the line wraps. */
function Passages({ items }: { items: readonly string[] }) {
  return (
    <span class="passages">
      {items
        .flatMap((item) => item.split("; "))
        .map((ref) => ref.replaceAll(" ", "\u00a0"))
        .join("; ")}
    </span>
  );
}
