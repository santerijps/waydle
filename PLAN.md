# Christian Daily Guessing Game: Plan

A daily guessing game with Bible and Christian themes, made up of several modes. Each mode has one puzzle per day, the same for every player, and picked from the date. Classic mode works like a Wordle-style attribute guesser. The other modes use other kinds of clues: quotes, emojis, maps and stories.

> Name: **Waydle**, as in "the way" (John 14:6). Visual identity: the "Scripture" design. A white page with black ink, Cormorant Garamond for headings and Inter for the interface. Colour appears only on the green, orange and red result tiles, and orange tiles are striped for colour-blind players. It has smooth transitions, honours reduced motion, aims for WCAG 2.2 AA, and works on desktop and mobile.

---

## Game modes

### 1. Classic (character)

Guess the Bible character. After each guess, every attribute tile turns green (match), yellow (partial match) or red (no match). For number attributes, an arrow shows higher or lower.

Candidate attributes:

| Attribute                    | Example values                                                           | Feedback                       |
| ---------------------------- | ------------------------------------------------------------------------ | ------------------------------ |
| Testament                    | Old / New / Both                                                         | exact                          |
| Gender                       | Male / Female                                                            | exact                          |
| Role(s)                      | Prophet, King, Apostle, Judge, Priest, Patriarch…                        | partial                        |
| Tribe / people group         | Judah, Levi, Benjamin, Gentile, Roman…                                   | exact                          |
| First book appeared in       | Genesis, Exodus, Matthew…                                                | exact + ↑/↓ by canonical order |
| Number of books mentioned in | 1, 2–5, 6+                                                               | ↑/↓                            |
| Notable location             | Jerusalem, Egypt, Galilee…                                               | partial                        |
| Era                          | Patriarchs, Exodus, Judges, United Kingdom, Exile, Gospels, Early Church | ↑/↓ by order                   |

### 2. Quote

Show a verse or a line someone says. The player guesses who said it. If they miss, extra hints appear: the book, then the chapter, then the surrounding context.

### 3. Emoji

A row of emojis stands for a character (or a story). Each wrong guess reveals one more emoji. Example: 🦁🕳️🙏 → Daniel.

### 4. Map (miracles and events)

Show a miracle or event, such as "Jesus turns water into wine". The player drops a pin on a map of the biblical world. The score depends on how far the pin is from the true spot (km), and each guess shows the direction toward it.

- Needs coordinates for each event. Only use places whose location is reasonably well known (e.g. Cana, Sea of Galilee, Jericho).
- Map: Leaflet with a simple base layer, or a custom stylised map of the ancient Near East.

### 5. Story

Clues reveal a Bible story one at a time, from vague to specific. The player guesses the story (e.g. "David and Goliath", "Feeding of the 5,000").

### 6. Book

Show a verse, theme or summary. The player guesses which book of the Bible it comes from. Feedback can show the testament, the section (Law, History, Wisdom, Prophets, Gospels, Epistles…) and ↑/↓ by canonical order.

### 7. King and 8. Prophet

Two modes of the same kind, each about a smaller group of people. Five clues go from vague to specific, one more after each wrong guess: emojis, quotes, prophecies, reigns and things the person did. When the game ends, every clue shows its reference. There are no attribute tiles, because they would give away the answer in so small a group. The guess box lists every name when opened, and shows each king's country because some names are shared.

### Possible extra modes (later)

- **Parable**: guess the parable from a symbol or a one-line clue.
- **Silhouette / artwork**: guess the character from a cropped classical painting (public-domain art only).
- **Verse fill-in**: a Wordle-style word guess for a missing key word in a famous verse.

---

## Shared features

- One daily puzzle per mode, picked from the date with a fixed seed. The same for everyone and reset at midnight (UTC or local, to be decided).
- Autocomplete for guesses (characters, books, stories).
- No sharing: the game has no Share button (decided 2026-12-15).
- Streaks and stats kept in localStorage (no accounts at first).
- "Yesterday's answer" shown on each mode.
- Works well on mobile, light and dark themes.

---

## Content (the hard part)

The code is simple. The real work is a clean, checked dataset.

| Dataset           | Fields                                               | Rough first target    |
| ----------------- | ---------------------------------------------------- | --------------------- |
| `characters.json` | id, name, aliases, all Classic attributes, emoji set | ~100–150 characters   |
| `quotes.json`     | text, speaker id, reference (book/ch/verse)          | ~300 quotes           |
| `events.json`     | title, description, reference, lat/lng, place name   | ~60 events / miracles |
| `stories.json`    | title, ordered clues, reference                      | ~80 stories           |
| `books.json`      | name, order, testament, section                      | 66 books              |

Notes:

- Quoted text uses the World English Bible (WEB), which is public domain. `test/fixtures/web.json` holds the WEB text of every referenced verse (from bible-api.com), and a test checks each quote is an exact excerpt.
- Write down any judgement calls, such as disputed locations, "era" boundaries and a character's roles, so the data stays consistent.
- Check every entry against a scripture reference.

---

## Tech stack

- **Toolchain: Bun 1.4.5 for everything.** No Vite, Prettier, ESLint-for-formatting or Jest/Vitest.
  - `bun install`: packages
  - `bun --hot` / `Bun.serve` with HTML imports: dev server
  - `bun build`: static production bundle
  - `bun fmt`: formatting
  - `bun check`: TypeScript type checking
  - `bun test`: all tests (game logic, daily seed, data validation)
- **Language:** TypeScript throughout. Static data in JSON files.
- **Frontend framework: Preact**, with React as the fallback. Write components in the standard React style (hooks, JSX). React-only libraries such as react-leaflet run through `preact/compat`. If that ever breaks down, switching to React only means changing the package names and a few imports.
- **Map:** Leaflet (directly, or react-leaflet via `preact/compat`).
- **Hosting:** static hosting (GitHub Pages / Netlify / Vercel). No backend needed for v1. Add a server later only for accounts, leaderboards or hiding answers.

### Framework options considered (chose Preact)

Bun's bundler compiles JSX/TSX natively, so JSX frameworks need no extra setup.

| Option         | Fit with Bun                  | Notes                                                       |
| -------------- | ----------------------------- | ----------------------------------------------------------- |
| **Preact**     | Native JSX, no plugin         | React-like API, ~4 KB. A good fit for a small static game.  |
| **React**      | Native JSX, no plugin         | Largest ecosystem (react-leaflet), heavier bundle.          |
| **Solid**      | Needs a Babel/compiler plugin | Fast and fine-grained, but more setup with the Bun bundler. |
| **Svelte**     | Needs a compiler plugin       | Pleasant to write, but more setup without SvelteKit/Vite.   |
| **Vanilla TS** | Zero setup                    | Workable for simple modes, gets messy as UI grows.          |

- **Daily selection:** hash of the date string → index into a shuffled list, so answers aren't in obvious order in the source.

---

## Roadmap

1. **MVP:** Classic mode + ~100 characters, daily seed, share button, stats.
2. Add Quote and Emoji modes (they reuse the character list).
3. Add Book mode (small, fixed dataset).
4. Add Map mode (needs event coordinates + map UI).
5. Add Story mode.
6. Polish: a hub page that links all modes, animations, accessibility, extra modes.

## Open questions

- Should apocryphal / deuterocanonical characters be included?
- Daily reset in UTC or local time?
- Add an endless / practice mode alongside the daily puzzles?
