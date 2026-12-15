# Waydle

A daily Bible guessing game with six modes (see [PLAN.md](PLAN.md)):

- **Classic**: guess the character from attribute feedback
- **Quote**: who said it? Wrong guesses reveal the book, then the reference
- **Emoji**: guess the character; each wrong guess shows one more emoji
- **Map**: click where the event happened (5 guesses, within 25 km counts)
- **Story**: guess the story; each wrong guess reveals a clearer clue
- **Book**: guess which book a verse is from

Built with [Bun](https://bun.com) 1.4.5, Preact and Leaflet. Scripture text is the World English Bible (public domain). It uses "Yahweh" where many translations have "the LORD".
Map tiles are Esri World Terrain Base (no place labels, so the map gives nothing away).
Fonts (Cormorant Garamond, Inter; SIL OFL 1.1) are self-hosted in `src/fonts/`, Latin subset only.

## Commands

```sh
bun install         # install dependencies
bun run dev         # dev server with hot reload at http://localhost:3000
bun run build       # static site in dist/
bun fmt             # format
bun check           # type check
bun test            # run tests
bun run verify      # fmt --check, check and test together
```

## Layout

- `src/data/`: characters, quotes, emojis, stories, verses, map events, books of the Bible
- `src/lib/`: game logic (comparison, daily puzzle, search, stats, sharing, geo). No UI code, all tested.
- `src/game/`: shared UI: `GuessMode` (every mode but Map), `GuessInput`, `ResultLine`, `useDailyGame`
- `src/modes/`: one small component per game mode
- `test/`: `bun test` suites, including checks on the character data

## Content

| Mode    | Puzzles        | Repeats after |
| ------- | -------------- | ------------- |
| Classic | 91 characters  | 91 days       |
| Quote   | 77 quotes      | 77 days       |
| Emoji   | 91 emoji clues | 91 days       |
| Map     | 50 events      | 50 days       |
| Story   | 54 stories     | 54 days       |
| Book    | 56 verses      | 56 days       |

## Adding content

1. Append new items to the **end** of the data list in `src/data/`. Never insert, reorder or delete.
2. For quotes and verses, add the WEB text of the verse to `test/fixtures/web.json`.
3. Add a release to `src/data/schedule.ts`, dated today or later, with the new total.
4. Run `bun test`.

New items join at the start of the mode's next cycle, so adding content never
changes today's puzzle or any earlier one. The tests reject duplicate or
indistinguishable characters, quotes that aren't exact WEB excerpts, and items
that haven't been released (step 3).
