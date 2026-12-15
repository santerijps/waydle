/** The 66 books of the Protestant canon, in order. */
export const BOOKS = [
  "Genesis",
  "Exodus",
  "Leviticus",
  "Numbers",
  "Deuteronomy",
  "Joshua",
  "Judges",
  "Ruth",
  "1 Samuel",
  "2 Samuel",
  "1 Kings",
  "2 Kings",
  "1 Chronicles",
  "2 Chronicles",
  "Ezra",
  "Nehemiah",
  "Esther",
  "Job",
  "Psalms",
  "Proverbs",
  "Ecclesiastes",
  "Song of Songs",
  "Isaiah",
  "Jeremiah",
  "Lamentations",
  "Ezekiel",
  "Daniel",
  "Hosea",
  "Joel",
  "Amos",
  "Obadiah",
  "Jonah",
  "Micah",
  "Nahum",
  "Habakkuk",
  "Zephaniah",
  "Haggai",
  "Zechariah",
  "Malachi",
  "Matthew",
  "Mark",
  "Luke",
  "John",
  "Acts",
  "Romans",
  "1 Corinthians",
  "2 Corinthians",
  "Galatians",
  "Ephesians",
  "Philippians",
  "Colossians",
  "1 Thessalonians",
  "2 Thessalonians",
  "1 Timothy",
  "2 Timothy",
  "Titus",
  "Philemon",
  "Hebrews",
  "James",
  "1 Peter",
  "2 Peter",
  "1 John",
  "2 John",
  "3 John",
  "Jude",
  "Revelation",
] as const;

export type BookName = (typeof BOOKS)[number];

export function bookIndex(book: BookName): number {
  return BOOKS.indexOf(book);
}

/** Traditional groupings, each a run of consecutive books. */
const SECTIONS: [first: BookName, section: string][] = [
  ["Genesis", "Law"],
  ["Joshua", "History"],
  ["Job", "Poetry"],
  ["Isaiah", "Major Prophets"],
  ["Hosea", "Minor Prophets"],
  ["Matthew", "Gospels"],
  ["Acts", "History"],
  ["Romans", "Paul's Letters"],
  ["Hebrews", "General Letters"],
  ["Revelation", "Prophecy"],
];

export function testamentOf(book: BookName): "Old" | "New" {
  return bookIndex(book) < bookIndex("Matthew") ? "Old" : "New";
}

export function sectionOf(book: BookName): string {
  const i = bookIndex(book);
  let section = SECTIONS[0]![1];
  for (const [first, name] of SECTIONS)
    if (bookIndex(first) <= i) section = name;
  return section;
}

/** Books as guessable options, with common alternative names. */
const BOOK_ALIASES: Partial<Record<BookName, string[]>> = {
  Psalms: ["Psalm"],
  "Song of Songs": ["Song of Solomon", "Canticles"],
  Revelation: ["Revelations", "Apocalypse"],
  Ecclesiastes: ["Qoheleth"],
};

export const BOOK_OPTIONS = BOOKS.map((b) => ({
  id: b,
  name: b,
  aliases: BOOK_ALIASES[b] ?? [],
}));
