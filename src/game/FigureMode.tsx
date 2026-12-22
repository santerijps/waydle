import { aboutFigure } from "../data/about/figures";
import { PASSAGES } from "../data/about/passages";
import {
  SCRIPTURE_KINDS,
  type Figure,
  type FigureClue,
  type FigurePuzzle,
} from "../data/figures";
import { GuessMode } from "./GuessMode";
import type { Mode } from "./useDailyGame";

/** Guess a king or prophet from mixed clues; each wrong guess reveals one more. */
export function FigureMode(props: {
  mode: Mode;
  seed: number;
  prompt: string;
  placeholder: string;
  puzzles: readonly FigurePuzzle[];
  figures: readonly Figure[];
}) {
  return (
    <GuessMode
      mode={props.mode}
      prompt={props.prompt}
      seed={props.seed}
      puzzles={props.puzzles}
      options={props.figures}
      answerOf={(p) => p.figure}
      about={(p) => aboutFigure(p.figure)}
      passages={(p) => PASSAGES[p.figure] ?? []}
      placeholder={props.placeholder}
      browse
      clue={(p, wrong, done) => (
        <ol class="clue-list" aria-label="Clues">
          {p.clues.slice(0, done ? p.clues.length : wrong + 1).map((c) => (
            <Clue key={c.text} clue={c} showRef={done} />
          ))}
        </ol>
      )}
    />
  );
}

function Clue({ clue, showRef }: { clue: FigureClue; showRef: boolean }) {
  const { kind, text, ref } = clue;
  return (
    <li>
      <span class="clue-kind">{kind}</span>
      <div class="clue-body">
        {kind === "Emojis" ? (
          <p class="emojis">{text}</p>
        ) : SCRIPTURE_KINDS.has(kind) ? (
          <p class="clue-text scripture">“{text}”</p>
        ) : (
          <p class="clue-text">{text}</p>
        )}
        {showRef && <p class="hint">{ref}</p>}
      </div>
    </li>
  );
}
