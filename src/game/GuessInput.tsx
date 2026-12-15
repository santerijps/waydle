import { useId, useRef, useState } from "preact/hooks";
import { findByName, search, type Named } from "../lib/search";

/**
 * Labelled text box with name suggestions (an ARIA combobox) and a Guess
 * button. Calls onPick with the chosen item.
 */
export function GuessInput<T extends Named>(props: {
  options: readonly T[];
  exclude: ReadonlySet<string>;
  placeholder: string;
  onPick: (item: T) => void;
}) {
  const { options, exclude, placeholder, onPick } = props;
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const suggestions = search(options, query, exclude);
  const open = suggestions.length > 0;

  function pick(item: T | undefined) {
    if (!item || exclude.has(item.id)) return;
    onPick(item);
    setQuery("");
    setHighlight(0);
    inputRef.current?.focus();
  }

  function submit() {
    pick(suggestions[highlight] ?? findByName(options, query));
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
      submit();
    } else if (e.key === "Escape") {
      setQuery("");
    }
  }

  return (
    <div class="guess-box">
      <label for={`${id}-input`}>Your guess</label>
      <div class="guess-row">
        <div class="guess-field">
          <input
            id={`${id}-input`}
            ref={inputRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-activedescendant={open ? `${id}-opt-${highlight}` : undefined}
            placeholder={placeholder}
            value={query}
            autoComplete="off"
            autoCapitalize="words"
            spellcheck={false}
            onInput={(e) => {
              setQuery(e.currentTarget.value);
              setHighlight(0);
            }}
            onKeyDown={onKeyDown}
          />
          <ul
            id={`${id}-list`}
            class="suggestions"
            role="listbox"
            hidden={!open}
          >
            {suggestions.map((item, i) => (
              <li
                key={item.id}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === highlight}
                onMouseEnter={() => setHighlight(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(item);
                }}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
        <button type="button" class="primary" onClick={submit}>
          Guess
        </button>
      </div>
    </div>
  );
}
