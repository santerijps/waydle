/** Anything the player can pick by name: a character, a story, a book. */
export interface Named {
  id: string;
  name: string;
  /** Other names a player might type. */
  aliases?: readonly string[];
  /** Shown beside the name, to tell apart options that share one. */
  note?: string;
}

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function names(item: Named): string[] {
  return [item.name, ...(item.aliases ?? [])].map(normalize);
}

/**
 * Items whose name or alias has a word starting with the query, excluding
 * ids in `exclude`. Names that start with the query come first.
 */
export function search<T extends Named>(
  all: readonly T[],
  query: string,
  exclude: ReadonlySet<string> = new Set(),
  limit = 8,
): T[] {
  const q = normalize(query);
  if (!q) return [];
  const scored: { item: T; score: number }[] = [];
  for (const item of all) {
    if (exclude.has(item.id)) continue;
    const ns = names(item);
    if (ns.some((n) => n.startsWith(q))) scored.push({ item, score: 0 });
    else if (ns.some((n) => n.split(" ").some((w) => w.startsWith(q))))
      scored.push({ item, score: 1 });
  }
  return scored
    .sort((a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name))
    .slice(0, limit)
    .map((s) => s.item);
}

/** Exact match on name or alias, for submitting with Enter. */
export function findByName<T extends Named>(
  all: readonly T[],
  text: string,
): T | undefined {
  const q = normalize(text);
  return all.find((item) => names(item).includes(q));
}
