import { ABOUT_STORIES } from "../data/about/stories";
import { STORIES } from "../data/stories";
import { GuessMode } from "../game/GuessMode";

/** Guess the story; each wrong guess reveals a more specific clue. */
export function StoryMode() {
  return (
    <GuessMode
      mode="story"
      prompt="Which story is this?"
      seed={0x5707}
      puzzles={STORIES}
      options={STORIES}
      answerOf={(s) => s.id}
      about={(s) => ABOUT_STORIES[s.id]!}
      placeholder="Guess the story"
      reveal={(s) => s.ref}
      clue={(s, wrong, done) => (
        <ol class="clues">
          {s.clues.slice(0, done ? s.clues.length : wrong + 1).map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
      )}
    />
  );
}
