import type { Character } from "../data/types";

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function names(c: Character): string[] {
  return [c.name, ...(c.aliases ?? [])].map(normalize);
}

/**
 * Characters whose name or alias has a word starting with the query,
 * excluding ids in `exclude`. Names that start with the query come first.
 */
export function searchCharacters(
  all: readonly Character[],
  query: string,
  exclude: ReadonlySet<string> = new Set(),
  limit = 8,
): Character[] {
  const q = normalize(query);
  if (!q) return [];
  const scored: { c: Character; score: number }[] = [];
  for (const c of all) {
    if (exclude.has(c.id)) continue;
    const ns = names(c);
    if (ns.some((n) => n.startsWith(q))) scored.push({ c, score: 0 });
    else if (ns.some((n) => n.split(" ").some((w) => w.startsWith(q))))
      scored.push({ c, score: 1 });
  }
  return scored
    .sort((a, b) => a.score - b.score || a.c.name.localeCompare(b.c.name))
    .slice(0, limit)
    .map((s) => s.c);
}

/** Exact match on name or alias, for submitting with Enter. */
export function findByName(
  all: readonly Character[],
  text: string,
): Character | undefined {
  const q = normalize(text);
  return all.find((c) => names(c).includes(q));
}
