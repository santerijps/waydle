# Scripture Guess (working title)

A daily Bible guessing game. See [PLAN.md](PLAN.md) for all planned modes.
Classic mode is implemented: guess the Bible character from attribute clues.

Built with [Bun](https://bun.com) 1.4.5 and Preact.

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

- `src/data/`: characters, books of the Bible, attribute types
- `src/lib/`: game logic (comparison, daily puzzle, search, stats, sharing). No UI code, all tested.
- `src/modes/`: one component per game mode
- `test/`: `bun test` suites, including checks on the character data

## Adding characters

Add entries to `src/data/characters.ts` and run `bun test`. The tests reject
duplicate ids or names, and characters that can't be told apart by their attributes.
Adding characters changes the daily schedule, so add them in batches, not in the middle of a day.
