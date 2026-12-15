import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { CHARACTERS } from "../data/characters";
import type { Character } from "../data/types";
import { ATTRIBUTES, compare, type Cell } from "../lib/compare";
import { dailyIndex, dayNumber, puzzleNumber } from "../lib/daily";
import { findByName, searchCharacters } from "../lib/search";
import { shareText } from "../lib/share";
import {
  EMPTY_STATS,
  load,
  recordWin,
  save,
  type DayState,
  type Stats,
} from "../lib/stats";

const SEED = 0x5c1a55;
const STATE_KEY = "classic:day";
const STATS_KEY = "classic:stats";

const byId = new Map(CHARACTERS.map((c) => [c.id, c]));

function answerFor(day: number): Character {
  return CHARACTERS[dailyIndex(day, CHARACTERS.length, SEED)]!;
}

export function ClassicMode({ appName }: { appName: string }) {
  const today = useMemo(() => dayNumber(new Date()), []);
  const answer = useMemo(() => answerFor(today), [today]);

  const [state, setState] = useState<DayState>(() => {
    const saved = load<DayState | null>(localStorage, STATE_KEY, null);
    return saved?.day === today
      ? saved
      : { day: today, guesses: [], won: false };
  });
  // Stats are recorded now but not shown yet.
  const [stats, setStats] = useState<Stats>(() =>
    load(localStorage, STATS_KEY, EMPTY_STATS),
  );
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => save(localStorage, STATE_KEY, state), [state]);
  useEffect(() => save(localStorage, STATS_KEY, stats), [stats]);

  const guessed = useMemo(() => new Set(state.guesses), [state.guesses]);
  const suggestions = state.won
    ? []
    : searchCharacters(CHARACTERS, query, guessed);
  const rows: { character: Character; cells: Cell[] }[] = state.guesses
    .map((id) => byId.get(id))
    .filter((c): c is Character => c !== undefined)
    .map((character) => ({ character, cells: compare(character, answer) }));

  function submit(character: Character | undefined) {
    if (!character || state.won || guessed.has(character.id)) return;
    const guesses = [...state.guesses, character.id];
    const won = character.id === answer.id;
    setState({ day: today, guesses, won });
    if (won) setStats((s) => recordWin(s, today, guesses.length));
    setQuery("");
    setHighlight(0);
    inputRef.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit(suggestions[highlight] ?? findByName(CHARACTERS, query));
    } else if (e.key === "Escape") {
      setQuery("");
    }
  }

  async function share() {
    const text = shareText(
      appName,
      puzzleNumber(new Date()),
      rows.map((r) => r.cells),
      state.won,
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  }

  return (
    <section>
      {state.won ? (
        <p class="result">
          {answer.name}, {state.guesses.length}{" "}
          {state.guesses.length === 1 ? "guess" : "guesses"}.{" "}
          <button type="button" onClick={share}>
            {copied ? "Copied" : "Share"}
          </button>
        </p>
      ) : (
        <div class="guess-box">
          <input
            ref={inputRef}
            type="text"
            placeholder="Guess a Bible character"
            value={query}
            autoFocus
            autoComplete="off"
            aria-label="Guess a character"
            onInput={(e) => {
              setQuery(e.currentTarget.value);
              setHighlight(0);
            }}
            onKeyDown={onKeyDown}
          />
          {suggestions.length > 0 && (
            <ul class="suggestions" role="listbox">
              {suggestions.map((c, i) => (
                <li
                  key={c.id}
                  role="option"
                  aria-selected={i === highlight}
                  class={i === highlight ? "highlight" : ""}
                  onMouseEnter={() => setHighlight(i)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    submit(c);
                  }}
                >
                  {c.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {rows.length > 0 && (
        <div class="board">
          <table>
            <thead>
              <tr>
                <th></th>
                {ATTRIBUTES.map((a) => (
                  <th key={a.key}>{a.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...rows].reverse().map(({ character, cells }) => (
                <tr key={character.id}>
                  <th scope="row">{character.name}</th>
                  {cells.map((cell) => (
                    <td key={cell.key} class={cell.status}>
                      {cell.value}
                      {cell.direction && (
                        <span aria-label={`answer is ${cell.direction}`}>
                          {cell.direction === "earlier" ? " ↑" : " ↓"}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
