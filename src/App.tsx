import { useEffect, useState } from "preact/hooks";
import { APP_NAME } from "./config";
import { Logo } from "./Logo";
import { BookMode } from "./modes/BookMode";
import { ClassicMode } from "./modes/ClassicMode";
import { EmojiMode } from "./modes/EmojiMode";
import { KingMode } from "./modes/KingMode";
import { MapMode } from "./modes/MapMode";
import { ProphetMode } from "./modes/ProphetMode";
import { QuoteMode } from "./modes/QuoteMode";
import { StoryMode } from "./modes/StoryMode";
import { ThemeToggle } from "./ThemeToggle";

const MODES = [
  { id: "classic", label: "Classic", Component: ClassicMode },
  { id: "quote", label: "Quote", Component: QuoteMode },
  { id: "emoji", label: "Emoji", Component: EmojiMode },
  { id: "map", label: "Map", Component: MapMode },
  { id: "story", label: "Story", Component: StoryMode },
  { id: "book", label: "Book", Component: BookMode },
  { id: "king", label: "King", Component: KingMode },
  { id: "prophet", label: "Prophet", Component: ProphetMode },
] as const;

/** The title in index.html, which search engines show. */
const HOME_TITLE = document.title;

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
  const index = MODES.indexOf(mode);

  useEffect(() => {
    const onHash = () => setMode(modeFromHash());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = location.hash ? `${mode.label} · ${APP_NAME}` : HOME_TITLE;
  }, [mode]);

  return (
    <main>
      <header class="masthead">
        <h1>
          <Logo />
          {APP_NAME}
        </h1>
        <p>
          <time dateTime={now.toLocaleDateString("sv-SE")}>
            {dateFormat.format(now)}
          </time>
          <ThemeToggle />
        </p>
      </header>
      <nav
        class="tabs"
        aria-label="Game modes"
        style={{
          "--i": index,
          "--n": MODES.length,
          "--col-narrow": index % 4,
          "--row-narrow": Math.floor(index / 4),
        }}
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
        <span class="footer-rule" aria-hidden="true" />
        <p>
          A new puzzle in every mode, each midnight.
          <br />
          Scripture from the{" "}
          <a href="https://worldenglish.bible/">World English Bible</a>. Maps by
          Esri.
          <br />
          Made with <a href="https://bun.com">Bun</a>,{" "}
          <a href="https://preactjs.com">Preact</a> and{" "}
          <a href="https://leafletjs.com">Leaflet</a>.
        </p>
        <a class="footer-source" href="https://github.com/santerijps/waydle">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
          </svg>
          Source on GitHub
        </a>
      </footer>
    </main>
  );
}
