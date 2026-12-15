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

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
});

export function App() {
  const [mode, setMode] = useState(modeFromHash);
  const now = new Date();

  useEffect(() => {
    const onHash = () => setMode(modeFromHash());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = `${mode.label} · ${APP_NAME}`;
  }, [mode]);

  return (
    <main>
      <header class="masthead">
        <h1>{APP_NAME}</h1>
        <p>
          <time dateTime={now.toLocaleDateString("sv-SE")}>
            {dateFormat.format(now)}
          </time>
        </p>
      </header>
      <nav
        class="tabs"
        aria-label="Game modes"
        style={{ "--i": MODES.indexOf(mode), "--n": MODES.length }}
      >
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
      <div class="mode" key={mode.id}>
        <mode.Component />
      </div>
      <footer class="footer">
        <p>A new puzzle in every mode each day, at midnight your time.</p>
        <p>
          Scripture from the{" "}
          <a href="https://worldenglish.bible/">World English Bible</a> (public
          domain). Map tiles by Esri. Built with{" "}
          <a href="https://bun.com">Bun</a>,{" "}
          <a href="https://preactjs.com">Preact</a> and{" "}
          <a href="https://leafletjs.com">Leaflet</a>. Source on{" "}
          <a href="https://github.com/santerijps/waydle">GitHub</a>.
        </p>
      </footer>
    </main>
  );
}
