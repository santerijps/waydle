import type { ComponentChildren } from "preact";
import { useMemo } from "preact/hooks";
import { APP_NAME } from "../config";
import type { Cell, Column, Status } from "../lib/compare";
import { puzzleNumber } from "../lib/daily";
import type { Named } from "../lib/search";
import { shareText } from "../lib/share";
import { Board } from "./Board";
import { GuessInput } from "./GuessInput";
import { ResultLine } from "./ResultLine";
import { useDailyGame, type Mode } from "./useDailyGame";

/**
 * A daily "guess the name" game: every mode except Map is one of these.
 * Today's puzzle P has one correct option O. Wrong guesses can reveal more
 * of the clue, and can show feedback cells (Classic, Book).
 */
export function GuessMode<P, O extends Named>(props: {
  /** Storage key and share label. */
  mode: Mode;
  label: string;
  seed: number;
  /** The question, e.g. "Who said this?". */
  prompt: string;
  puzzles: readonly P[];
  options: readonly O[];
  answerOf: (puzzle: P) => string;
  placeholder: string;
  /** The clue, given how many wrong guesses so far and whether the game is over. */
  clue?: (puzzle: P, wrong: number, done: boolean) => ComponentChildren;
  /** Shown once the game is over, e.g. a scripture reference. */
  reveal?: (puzzle: P) => string;
  columns?: readonly Column[];
  feedback?: (guess: O, answer: O) => Cell[];
}) {
  const { puzzles, options, answerOf, columns, feedback } = props;
  const byId = useMemo(() => new Map(options.map((o) => [o.id, o])), [options]);
  const game = useDailyGame({
    mode: props.mode,
    seed: props.seed,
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
      status: (o.id === answer.id ? "correct" : "wrong") as Status,
      cells: feedback ? feedback(o, answer) : [],
    }));

  function share(): string {
    return shareText({
      appName: APP_NAME,
      mode: props.label,
      puzzle: puzzleNumber(new Date()),
      rows: feedback
        ? rows.map((r) => r.cells.map((c) => c.status))
        : [rows.map((r) => r.status)],
      won: game.won,
      guessCount: game.guesses.length,
    });
  }

  const count = game.guesses.length;

  return (
    <section class="game">
      <h2 class="prompt">{props.prompt}</h2>
      {props.clue && (
        <div class="clue">{props.clue(puzzle, wrong, game.done)}</div>
      )}

      {game.done ? (
        <ResultLine shareText={share}>
          <strong>{answer.name}</strong>
          {props.reveal && <> · {props.reveal(puzzle)}</>}
          <br />
          Solved in {count} {count === 1 ? "guess" : "guesses"}.
        </ResultLine>
      ) : (
        <GuessInput
          options={options}
          exclude={guessed}
          placeholder={props.placeholder}
          onPick={(o) => game.guess(o.id, o.id === answer.id)}
        />
      )}

      <Board columns={columns} rows={[...rows].reverse()} />
    </section>
  );
}
