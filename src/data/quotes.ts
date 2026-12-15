import type { BookName } from "./books";

/** A line spoken by a character in CHARACTERS. Text: World English Bible (public domain). */
/* Each text is an exact excerpt of the verse; test/content.test.ts checks this. */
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
    text: "The woman whom you gave to be with me, she gave me fruit from the tree, and I ate it.",
  },
  {
    speaker: "eve",
    book: "Genesis",
    ref: "3:13",
    text: "The serpent deceived me, and I ate.",
  },
  {
    speaker: "noah",
    book: "Genesis",
    ref: "9:25",
    text: "Canaan is cursed. He will be a servant of servants to his brothers.",
  },
  {
    speaker: "sarah",
    book: "Genesis",
    ref: "18:12",
    text: "After I have grown old will I have pleasure, my lord being old also?",
  },
  {
    speaker: "abraham",
    book: "Genesis",
    ref: "22:8",
    text: "God will provide himself the lamb for a burnt offering, my son.",
  },
  {
    speaker: "isaac",
    book: "Genesis",
    ref: "27:22",
    text: "The voice is Jacob’s voice, but the hands are the hands of Esau.",
  },
  {
    speaker: "jacob",
    book: "Genesis",
    ref: "32:26",
    text: "I won’t let you go, unless you bless me.",
  },
  {
    speaker: "joseph-son-of-jacob",
    book: "Genesis",
    ref: "50:20",
    text: "As for you, you meant evil against me, but God meant it for good.",
  },
  {
    speaker: "moses",
    book: "Exodus",
    ref: "3:11",
    text: "Who am I, that I should go to Pharaoh, and that I should bring the children of Israel out of Egypt?",
  },
  {
    speaker: "miriam",
    book: "Exodus",
    ref: "15:21",
    text: "Sing to Yahweh, for he has triumphed gloriously. The horse and his rider he has thrown into the sea.",
  },
  {
    speaker: "aaron",
    book: "Exodus",
    ref: "32:24",
    text: "I threw it into the fire, and out came this calf.",
  },
  {
    speaker: "joshua",
    book: "Joshua",
    ref: "24:15",
    text: "As for me and my house, we will serve Yahweh.",
  },
  {
    speaker: "deborah",
    book: "Judges",
    ref: "4:14",
    text: "Go; for this is the day in which Yahweh has delivered Sisera into your hand.",
  },
  {
    speaker: "gideon",
    book: "Judges",
    ref: "6:15",
    text: "O Lord, how shall I save Israel? Behold, my family is the poorest in Manasseh, and I am the least in my father’s house.",
  },
  {
    speaker: "samson",
    book: "Judges",
    ref: "16:28",
    text: "Lord Yahweh, remember me, please, and strengthen me, please, only this once, God.",
  },
  {
    speaker: "ruth",
    book: "Ruth",
    ref: "1:16",
    text: "Where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God.",
  },
  {
    speaker: "samuel",
    book: "1 Samuel",
    ref: "3:10",
    text: "Speak; for your servant hears.",
  },
  {
    speaker: "saul",
    book: "1 Samuel",
    ref: "15:24",
    text: "I have sinned; for I have transgressed the commandment of Yahweh, and your words.",
  },
  {
    speaker: "goliath",
    book: "1 Samuel",
    ref: "17:10",
    text: "I defy the armies of Israel today! Give me a man, that we may fight together!",
  },
  {
    speaker: "david",
    book: "1 Samuel",
    ref: "17:45",
    text: "You come to me with a sword, with a spear, and with a javelin; but I come to you in the name of Yahweh of Armies.",
  },
  {
    speaker: "solomon",
    book: "1 Kings",
    ref: "3:9",
    text: "Give your servant therefore an understanding heart to judge your people, that I may discern between good and evil.",
  },
  {
    speaker: "elijah",
    book: "1 Kings",
    ref: "18:21",
    text: "How long will you waver between the two sides? If Yahweh is God, follow him; but if Baal, then follow him.",
  },
  {
    speaker: "jezebel",
    book: "1 Kings",
    ref: "21:7",
    text: "Do you now govern the kingdom of Israel? Arise, and eat bread, and let your heart be merry. I will give you the vineyard of Naboth the Jezreelite.",
  },
  {
    speaker: "elisha",
    book: "2 Kings",
    ref: "2:9",
    text: "Please let a double portion of your spirit be on me.",
  },
  {
    speaker: "nehemiah",
    book: "Nehemiah",
    ref: "6:3",
    text: "I am doing a great work, so that I can’t come down.",
  },
  {
    speaker: "esther",
    book: "Esther",
    ref: "4:16",
    text: "Then I will go in to the king, which is against the law; and if I perish, I perish.",
  },
  {
    speaker: "nebuchadnezzar",
    book: "Daniel",
    ref: "4:30",
    text: "Is not this great Babylon, which I have built for the royal dwelling place, by the might of my power and for the glory of my majesty?",
  },
  {
    speaker: "daniel",
    book: "Daniel",
    ref: "6:22",
    text: "My God has sent his angel, and has shut the lions’ mouths, and they have not hurt me.",
  },
  {
    speaker: "jonah",
    book: "Jonah",
    ref: "1:12",
    text: "Take me up, and throw me into the sea. Then the sea will be calm for you.",
  },

  // New Testament
  {
    speaker: "herod-the-great",
    book: "Matthew",
    ref: "2:8",
    text: "Go and search diligently for the young child. When you have found him, bring me word, so that I also may come and worship him.",
  },
  {
    speaker: "peter",
    book: "Matthew",
    ref: "16:16",
    text: "You are the Christ, the Son of the living God.",
  },
  {
    speaker: "judas-iscariot",
    book: "Matthew",
    ref: "26:15",
    text: "What are you willing to give me, that I should deliver him to you?",
  },
  {
    speaker: "mary-mother-of-jesus",
    book: "Luke",
    ref: "1:38",
    text: "Behold, the servant of the Lord; let it be done to me according to your word.",
  },
  {
    speaker: "martha",
    book: "Luke",
    ref: "10:40",
    text: "Lord, don’t you care that my sister left me to serve alone? Ask her therefore to help me.",
  },
  {
    speaker: "zacchaeus",
    book: "Luke",
    ref: "19:8",
    text: "Behold, Lord, half of my goods I give to the poor. If I have wrongfully exacted anything of anyone, I restore four times as much.",
  },
  {
    speaker: "john-the-baptist",
    book: "John",
    ref: "1:29",
    text: "Behold, the Lamb of God, who takes away the sin of the world!",
  },
  {
    speaker: "andrew",
    book: "John",
    ref: "1:41",
    text: "We have found the Messiah!",
  },
  {
    speaker: "nicodemus",
    book: "John",
    ref: "3:4",
    text: "How can a man be born when he is old? Can he enter a second time into his mother’s womb, and be born?",
  },
  {
    speaker: "jesus",
    book: "John",
    ref: "14:6",
    text: "I am the way, the truth, and the life. No one comes to the Father, except through me.",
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
    text: "Because they have taken away my Lord, and I don’t know where they have laid him.",
  },
  {
    speaker: "thomas",
    book: "John",
    ref: "20:25",
    text: "Unless I see in his hands the print of the nails, put my finger into the print of the nails, and put my hand into his side, I will not believe.",
  },
  {
    speaker: "stephen",
    book: "Acts",
    ref: "7:60",
    text: "Lord, don’t hold this sin against them!",
  },
  {
    speaker: "lydia",
    book: "Acts",
    ref: "16:15",
    text: "If you have judged me to be faithful to the Lord, come into my house, and stay.",
  },
  {
    speaker: "paul",
    book: "Philippians",
    ref: "4:13",
    text: "I can do all things through Christ, who strengthens me.",
  },
];
