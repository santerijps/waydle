import { useId, useRef, useState } from "preact/hooks";
import { findByName, search, type Named } from "../lib/search";

/**
 * Labelled text box with name suggestions (an ARIA combobox) and a Guess
 * button. Calls onPick with the chosen item. With `browse`, opening the empty
 * box lists every option, in the order given.
 */
export function GuessInput<T extends Named>(props: {
  options: readonly T[];
  exclude: ReadonlySet<string>;
  placeholder: string;
  browse?: boolean;
  onPick: (item: T) => void;
}) {
  const { options, exclude, placeholder, browse, onPick } = props;
  const [query, setQuery] = useState("");
  // -1 is none: while browsing, Enter must not guess the first name unasked.
  const [highlight, setHighlight] = useState(-1);
  const [browsing, setBrowsing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const suggestions =
    browsing && query === ""
      ? options.filter((o) => !exclude.has(o.id))
      : search(options, query, exclude);
  const open = suggestions.length > 0;

  function pick(item: T | undefined) {
    if (!item || exclude.has(item.id)) return;
    onPick(item);
    setQuery("");
    setHighlight(-1);
    inputRef.current?.focus();
    // After focus(), which opens the list: it would cover the new clue.
    setBrowsing(false);
  }

  function submit() {
    pick(suggestions[highlight] ?? findByName(options, query));
  }

  function openBrowse() {
    if (browse) setBrowsing(true);
  }

  function moveTo(i: number) {
    setHighlight(i);
    document
      .getElementById(`${id}-opt-${i}`)
      ?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open) moveTo(Math.min(highlight + 1, suggestions.length - 1));
      else openBrowse();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (open) moveTo(Math.max(highlight - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "Escape") {
      setQuery("");
      setHighlight(-1);
      setBrowsing(false);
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
            aria-activedescendant={
              open && highlight >= 0 ? `${id}-opt-${highlight}` : undefined
            }
            placeholder={placeholder}
            value={query}
            autoComplete="off"
            autoCapitalize="words"
            spellcheck={false}
            onInput={(e) => {
              const { value } = e.currentTarget;
              setQuery(value);
              setHighlight(value === "" ? -1 : 0);
              openBrowse();
            }}
            onFocus={openBrowse}
            onClick={openBrowse}
            onBlur={() => setBrowsing(false)}
            onKeyDown={onKeyDown}
          />
          <ul
            id={`${id}-list`}
            class="suggestions"
            role="listbox"
            hidden={!open}
            // Keep focus in the box, so using the scroll bar doesn't close the list.
            onMouseDown={(e) => e.preventDefault()}
          >
            {suggestions.map((item, i) => (
              <li
                key={item.id}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === highlight}
                onMouseEnter={() => setHighlight(i)}
                onMouseDown={() => pick(item)}
              >
                {item.name}
                {item.note && <span class="note">{item.note}</span>}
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
