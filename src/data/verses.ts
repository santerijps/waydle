import type { BookName } from "./books";

/** A well-known verse for Book mode. Text: KJV (public domain). */
export interface Verse {
  book: BookName;
  ref: string;
  text: string;
}

export const VERSES: Verse[] = [
  {
    book: "Genesis",
    ref: "1:1",
    text: "In the beginning God created the heaven and the earth.",
  },
  {
    book: "Exodus",
    ref: "20:3",
    text: "Thou shalt have no other gods before me.",
  },
  {
    book: "Leviticus",
    ref: "19:18",
    text: "Thou shalt love thy neighbour as thyself: I am the LORD.",
  },
  {
    book: "Numbers",
    ref: "6:24",
    text: "The LORD bless thee, and keep thee.",
  },
  {
    book: "Deuteronomy",
    ref: "6:4",
    text: "Hear, O Israel: The LORD our God is one LORD.",
  },
  {
    book: "Joshua",
    ref: "1:9",
    text: "Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
  },
  {
    book: "Job",
    ref: "19:25",
    text: "For I know that my redeemer liveth, and that he shall stand at the latter day upon the earth.",
  },
  {
    book: "Psalms",
    ref: "23:1",
    text: "The LORD is my shepherd; I shall not want.",
  },
  {
    book: "Psalms",
    ref: "119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    book: "Proverbs",
    ref: "3:5",
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
  },
  {
    book: "Ecclesiastes",
    ref: "3:1",
    text: "To every thing there is a season, and a time to every purpose under the heaven.",
  },
  {
    book: "Isaiah",
    ref: "9:6",
    text: "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder.",
  },
  {
    book: "Isaiah",
    ref: "40:31",
    text: "They shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
  },
  {
    book: "Jeremiah",
    ref: "29:11",
    text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
  },
  {
    book: "Lamentations",
    ref: "3:22–23",
    text: "His compassions fail not. They are new every morning: great is thy faithfulness.",
  },
  {
    book: "Micah",
    ref: "6:8",
    text: "What doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
  },
  {
    book: "Habakkuk",
    ref: "2:4",
    text: "The just shall live by his faith.",
  },
  {
    book: "Matthew",
    ref: "5:9",
    text: "Blessed are the peacemakers: for they shall be called the children of God.",
  },
  {
    book: "Mark",
    ref: "16:15",
    text: "Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    book: "Luke",
    ref: "2:11",
    text: "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
  },
  {
    book: "John",
    ref: "3:16",
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    book: "Romans",
    ref: "3:23",
    text: "For all have sinned, and come short of the glory of God.",
  },
  {
    book: "Romans",
    ref: "8:28",
    text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
  },
  {
    book: "1 Corinthians",
    ref: "13:4",
    text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up.",
  },
  {
    book: "Galatians",
    ref: "5:22",
    text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith.",
  },
  {
    book: "Ephesians",
    ref: "2:8",
    text: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.",
  },
  {
    book: "Philippians",
    ref: "4:6",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  },
  {
    book: "2 Timothy",
    ref: "3:16",
    text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.",
  },
  {
    book: "Hebrews",
    ref: "11:1",
    text: "Now faith is the substance of things hoped for, the evidence of things not seen.",
  },
  {
    book: "James",
    ref: "1:22",
    text: "But be ye doers of the word, and not hearers only, deceiving your own selves.",
  },
  {
    book: "1 Peter",
    ref: "5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
  {
    book: "1 John",
    ref: "4:8",
    text: "He that loveth not knoweth not God; for God is love.",
  },
  {
    book: "Revelation",
    ref: "21:4",
    text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying.",
  },
];
