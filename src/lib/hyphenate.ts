/**
 * Break points for long words in the narrow name tile (Classic and Book).
 * Set by hand, because browsers only hyphenate on their own where they have
 * a dictionary for it, which many don't. A soft hyphen only shows when the
 * word actually breaks there.
 */
const BREAKS: Record<string, string> = {
  Corinthians: "Co-rin-thi-ans",
  Deuteronomy: "Deu-ter-on-omy",
  Ecclesiastes: "Ec-cle-si-as-tes",
  Lamentations: "Lam-en-ta-tions",
  Nebuchadnezzar: "Neb-u-chad-nez-zar",
  Philippians: "Phi-lip-pi-ans",
  Thessalonians: "Thes-sa-lo-nians",
};

/** Words this long may not fit the name tile, so they need break points. */
export const LONG_WORD = 11;

/** Written as a char code: the formatter turns a string escape for it into an invisible character. */
export const SOFT_HYPHEN = String.fromCharCode(0xad);

/** The name with soft hyphens in its long words. */
export function hyphenate(name: string): string {
  return name
    .split(" ")
    .map((w) => BREAKS[w]?.replaceAll("-", SOFT_HYPHEN) ?? w)
    .join(" ");
}

/** Words in the name that are long enough to need break points but have none. */
export function missingBreaks(name: string): string[] {
  return name
    .split(" ")
    .filter((w) => w.replace(/\W/g, "").length >= LONG_WORD && !BREAKS[w]);
}
