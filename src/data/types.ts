import type { Named } from "../lib/search";
import type { BookName } from "./books";

export type Testament = "Old" | "New";
export type Gender = "Male" | "Female";

/** Ordered: earlier eras come first. */
export const ERAS = [
  "Primeval",
  "Patriarchs",
  "Exodus & Conquest",
  "Judges",
  "United Kingdom",
  "Divided Kingdom",
  "Exile & Return",
  "Gospels",
  "Early Church",
] as const;
export type Era = (typeof ERAS)[number];

export type Role =
  | "Apostle"
  | "Disciple"
  | "First human"
  | "Fisherman"
  | "Governor"
  | "Judge"
  | "King"
  | "Leader"
  | "Martyr"
  | "Matriarch"
  | "Merchant"
  | "Messiah"
  | "Missionary"
  | "Mother of Jesus"
  | "Carpenter"
  | "Official"
  | "Patriarch"
  | "Pharisee"
  | "Poet"
  | "Priest"
  | "Prophet"
  | "Queen"
  | "Tax collector"
  | "Teacher"
  | "Warrior"
  | "Widow"
  | "Farmer"
  | "Hunter"
  | "Landowner"
  | "Mother"
  | "Prince"
  | "Prisoner"
  | "Scribe"
  | "Servant"
  | "Shepherd"
  | "Soldier"
  | "Spy"
  | "Tentmaker";

/** An Israelite tribe where scripture states it, otherwise the person's people. */
export type People =
  | "Primeval"
  | "Hebrew"
  | "Benjamin"
  | "Dan"
  | "Ephraim"
  | "Judah"
  | "Levi"
  | "Manasseh"
  | "Israelite (tribe not stated)"
  | "Babylonian"
  | "Gentile"
  | "Idumean"
  | "Moabite"
  | "Philistine"
  | "Phoenician"
  | "Roman"
  | "Asher"
  | "Aramean"
  | "Egyptian"
  | "Persian";

export type Place =
  | "Eden"
  | "Ararat"
  | "Mesopotamia"
  | "Canaan"
  | "Egypt"
  | "Wilderness"
  | "Israel"
  | "Jerusalem"
  | "Bethlehem"
  | "Philistia"
  | "Moab"
  | "Nineveh"
  | "Babylon"
  | "Persia"
  | "Galilee"
  | "Judea"
  | "Samaria"
  | "Asia Minor"
  | "Greece"
  | "Rome"
  | "Land of Nod"
  | "Sodom"
  | "Edom"
  | "Aram"
  | "Damascus";

export interface Character extends Named {
  gender: Gender;
  testament: Testament;
  roles: Role[];
  people: People;
  era: Era;
  /**
   * First book, in Protestant canonical order, where the character speaks or
   * acts in the narrative (a passing mention does not count).
   */
  firstBook: BookName;
  places: Place[];
}
