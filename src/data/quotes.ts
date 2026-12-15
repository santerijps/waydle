import type { BookName } from "./books";

/** A line spoken by a character in CHARACTERS. Text: KJV (public domain). */
export interface Quote {
  text: string;
  speaker: string;
  book: BookName;
  ref: string;
}

export const QUOTES: Quote[] = [
  // Old Testament
  {
    speaker: "adam",
    book: "Genesis",
    ref: "3:12",
    text: "The woman whom thou gavest to be with me, she gave me of the tree, and I did eat.",
  },
  {
    speaker: "eve",
    book: "Genesis",
    ref: "3:13",
    text: "The serpent beguiled me, and I did eat.",
  },
  {
    speaker: "noah",
    book: "Genesis",
    ref: "9:25",
    text: "Cursed be Canaan; a servant of servants shall he be unto his brethren.",
  },
  {
    speaker: "sarah",
    book: "Genesis",
    ref: "18:12",
    text: "After I am waxed old shall I have pleasure, my lord being old also?",
  },
  {
    speaker: "abraham",
    book: "Genesis",
    ref: "22:8",
    text: "My son, God will provide himself a lamb for a burnt offering.",
  },
  {
    speaker: "isaac",
    book: "Genesis",
    ref: "27:22",
    text: "The voice is Jacob's voice, but the hands are the hands of Esau.",
  },
  {
    speaker: "jacob",
    book: "Genesis",
    ref: "32:26",
    text: "I will not let thee go, except thou bless me.",
  },
  {
    speaker: "joseph-son-of-jacob",
    book: "Genesis",
    ref: "50:20",
    text: "But as for you, ye thought evil against me; but God meant it unto good.",
  },
  {
    speaker: "moses",
    book: "Exodus",
    ref: "3:11",
    text: "Who am I, that I should go unto Pharaoh, and that I should bring forth the children of Israel out of Egypt?",
  },
  {
    speaker: "miriam",
    book: "Exodus",
    ref: "15:21",
    text: "Sing ye to the LORD, for he hath triumphed gloriously; the horse and his rider hath he thrown into the sea.",
  },
  {
    speaker: "aaron",
    book: "Exodus",
    ref: "32:24",
    text: "I cast it into the fire, and there came out this calf.",
  },
  {
    speaker: "joshua",
    book: "Joshua",
    ref: "24:15",
    text: "As for me and my house, we will serve the LORD.",
  },
  {
    speaker: "deborah",
    book: "Judges",
    ref: "4:14",
    text: "Up; for this is the day in which the LORD hath delivered Sisera into thine hand.",
  },
  {
    speaker: "gideon",
    book: "Judges",
    ref: "6:15",
    text: "Oh my Lord, wherewith shall I save Israel? behold, my family is poor in Manasseh, and I am the least in my father's house.",
  },
  {
    speaker: "samson",
    book: "Judges",
    ref: "16:28",
    text: "O Lord GOD, remember me, I pray thee, and strengthen me, I pray thee, only this once, O God.",
  },
  {
    speaker: "ruth",
    book: "Ruth",
    ref: "1:16",
    text: "Whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God.",
  },
  {
    speaker: "samuel",
    book: "1 Samuel",
    ref: "3:10",
    text: "Speak; for thy servant heareth.",
  },
  {
    speaker: "saul",
    book: "1 Samuel",
    ref: "15:24",
    text: "I have sinned: for I have transgressed the commandment of the LORD, and thy words.",
  },
  {
    speaker: "goliath",
    book: "1 Samuel",
    ref: "17:10",
    text: "I defy the armies of Israel this day; give me a man, that we may fight together.",
  },
  {
    speaker: "david",
    book: "1 Samuel",
    ref: "17:45",
    text: "Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts.",
  },
  {
    speaker: "solomon",
    book: "1 Kings",
    ref: "3:9",
    text: "Give therefore thy servant an understanding heart to judge thy people, that I may discern between good and bad.",
  },
  {
    speaker: "elijah",
    book: "1 Kings",
    ref: "18:21",
    text: "How long halt ye between two opinions? if the LORD be God, follow him: but if Baal, then follow him.",
  },
  {
    speaker: "jezebel",
    book: "1 Kings",
    ref: "21:7",
    text: "Dost thou now govern the kingdom of Israel? arise, and eat bread, and let thine heart be merry: I will give thee the vineyard of Naboth the Jezreelite.",
  },
  {
    speaker: "elisha",
    book: "2 Kings",
    ref: "2:9",
    text: "I pray thee, let a double portion of thy spirit be upon me.",
  },
  {
    speaker: "nehemiah",
    book: "Nehemiah",
    ref: "6:3",
    text: "I am doing a great work, so that I cannot come down.",
  },
  {
    speaker: "esther",
    book: "Esther",
    ref: "4:16",
    text: "And so will I go in unto the king, which is not according to the law: and if I perish, I perish.",
  },
  {
    speaker: "nebuchadnezzar",
    book: "Daniel",
    ref: "4:30",
    text: "Is not this great Babylon, that I have built for the house of the kingdom by the might of my power, and for the honour of my majesty?",
  },
  {
    speaker: "daniel",
    book: "Daniel",
    ref: "6:22",
    text: "My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me.",
  },
  {
    speaker: "jonah",
    book: "Jonah",
    ref: "1:12",
    text: "Take me up, and cast me forth into the sea; so shall the sea be calm unto you.",
  },

  // New Testament
  {
    speaker: "herod-the-great",
    book: "Matthew",
    ref: "2:8",
    text: "Go and search diligently for the young child; and when ye have found him, bring me word again, that I may come and worship him also.",
  },
  {
    speaker: "peter",
    book: "Matthew",
    ref: "16:16",
    text: "Thou art the Christ, the Son of the living God.",
  },
  {
    speaker: "judas-iscariot",
    book: "Matthew",
    ref: "26:15",
    text: "What will ye give me, and I will deliver him unto you?",
  },
  {
    speaker: "mary-mother-of-jesus",
    book: "Luke",
    ref: "1:38",
    text: "Behold the handmaid of the Lord; be it unto me according to thy word.",
  },
  {
    speaker: "martha",
    book: "Luke",
    ref: "10:40",
    text: "Lord, dost thou not care that my sister hath left me to serve alone? bid her therefore that she help me.",
  },
  {
    speaker: "zacchaeus",
    book: "Luke",
    ref: "19:8",
    text: "Behold, Lord, the half of my goods I give to the poor; and if I have taken any thing from any man by false accusation, I restore him fourfold.",
  },
  {
    speaker: "john-the-baptist",
    book: "John",
    ref: "1:29",
    text: "Behold the Lamb of God, which taketh away the sin of the world.",
  },
  {
    speaker: "andrew",
    book: "John",
    ref: "1:41",
    text: "We have found the Messias, which is, being interpreted, the Christ.",
  },
  {
    speaker: "nicodemus",
    book: "John",
    ref: "3:4",
    text: "How can a man be born when he is old? can he enter the second time into his mother's womb, and be born?",
  },
  {
    speaker: "jesus",
    book: "John",
    ref: "14:6",
    text: "I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
  },
  {
    speaker: "pontius-pilate",
    book: "John",
    ref: "18:38",
    text: "What is truth?",
  },
  {
    speaker: "mary-magdalene",
    book: "John",
    ref: "20:13",
    text: "Because they have taken away my Lord, and I know not where they have laid him.",
  },
  {
    speaker: "thomas",
    book: "John",
    ref: "20:25",
    text: "Except I shall see in his hands the print of the nails, and put my finger into the print of the nails, and thrust my hand into his side, I will not believe.",
  },
  {
    speaker: "stephen",
    book: "Acts",
    ref: "7:60",
    text: "Lord, lay not this sin to their charge.",
  },
  {
    speaker: "lydia",
    book: "Acts",
    ref: "16:15",
    text: "If ye have judged me to be faithful to the Lord, come into my house, and abide there.",
  },
  {
    speaker: "paul",
    book: "Philippians",
    ref: "4:13",
    text: "I can do all things through Christ which strengtheneth me.",
  },
];
