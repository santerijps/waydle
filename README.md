# Scripture Guess (working title)

A daily Bible guessing game with six modes (see [PLAN.md](PLAN.md)):

- **Classic**: guess the character from attribute feedback
- **Quote**: who said it? Wrong guesses reveal the book, then the reference
- **Emoji**: guess the character; each wrong guess shows one more emoji
- **Map**: click where the event happened (5 guesses, within 25 km counts)
- **Story**: guess the story; each wrong guess reveals a clearer clue
- **Book**: guess which book a verse is from

Built with [Bun](https://bun.com) 1.4.5, Preact and Leaflet. Scripture text is the World English Bible (public domain). It uses "Yahweh" where many translations have "the LORD".
Map tiles are Esri World Terrain Base (no place labels, so the map gives nothing away).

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

## Adding characters

Add entries to `src/data/characters.ts` and run `bun test`. The tests reject
duplicate ids or names, and characters that can't be told apart by their attributes.
Adding characters changes the daily schedule, so add them in batches, not in the middle of a day.
