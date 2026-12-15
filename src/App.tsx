import { useEffect, useState } from "preact/hooks";
import { APP_NAME } from "./config";
import { BookMode } from "./modes/BookMode";
import { ClassicMode } from "./modes/ClassicMode";
import { EmojiMode } from "./modes/EmojiMode";
import { MapMode } from "./modes/MapMode";
import { QuoteMode } from "./modes/QuoteMode";
import { StoryMode } from "./modes/StoryMode";

const MODES = [
  { id: "classic", label: "Classic", Component: ClassicMode },
  { id: "quote", label: "Quote", Component: QuoteMode },
  { id: "emoji", label: "Emoji", Component: EmojiMode },
  { id: "map", label: "Map", Component: MapMode },
  { id: "story", label: "Story", Component: StoryMode },
  { id: "book", label: "Book", Component: BookMode },
] as const;

function modeFromHash() {
  const id = location.hash.slice(1);
  return MODES.find((m) => m.id === id) ?? MODES[0];
}

export function App() {
  const [mode, setMode] = useState(modeFromHash);

  useEffect(() => {
    const onHash = () => setMode(modeFromHash());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  return (
    <main>
      <h1>{APP_NAME}</h1>
      <nav>
        {MODES.map((m) => (
          <a
            key={m.id}
            href={`#${m.id}`}
            aria-current={m.id === mode.id ? "page" : undefined}
          >
            {m.label}
          </a>
        ))}
      </nav>
      <mode.Component key={mode.id} />
    </main>
  );
}
