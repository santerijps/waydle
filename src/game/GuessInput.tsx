import { useRef, useState } from "preact/hooks";
import { findByName, search, type Named } from "../lib/search";

/** Text box with name suggestions. Calls onPick with the chosen item. */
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
  const suggestions = search(options, query, exclude);

  function pick(item: T | undefined) {
    if (!item || exclude.has(item.id)) return;
    onPick(item);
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
      pick(suggestions[highlight] ?? findByName(options, query));
    } else if (e.key === "Escape") {
      setQuery("");
    }
  }

  return (
    <div class="guess-box">
      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={query}
        autoFocus
        autoComplete="off"
        aria-label={placeholder}
        onInput={(e) => {
          setQuery(e.currentTarget.value);
          setHighlight(0);
        }}
        onKeyDown={onKeyDown}
      />
      {suggestions.length > 0 && (
        <ul class="suggestions" role="listbox">
          {suggestions.map((item, i) => (
            <li
              key={item.id}
              role="option"
              aria-selected={i === highlight}
              class={i === highlight ? "highlight" : ""}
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
      )}
    </div>
  );
}
