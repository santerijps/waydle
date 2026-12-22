import type { Figure, FigurePuzzle } from "./figures";

/**
 * Every king the player can guess: all the kings of Israel and Judah, and the
 * foreign kings with a part in the story. People who are also in CHARACTERS
 * keep the same id. Queen Athaliah is left out, as the question is "which king".
 */
export const KINGS: Figure[] = [
  // Before the kingdom split
  { id: "saul", name: "Saul", note: "Israel and Judah" },
  { id: "david", name: "David", note: "Israel and Judah" },
  { id: "solomon", name: "Solomon", note: "Israel and Judah" },

  // Judah
  { id: "rehoboam", name: "Rehoboam", note: "Judah" },
  { id: "abijah", name: "Abijah", aliases: ["Abijam"], note: "Judah" },
  { id: "asa", name: "Asa", note: "Judah" },
  { id: "jehoshaphat", name: "Jehoshaphat", note: "Judah" },
  {
    id: "jehoram-of-judah",
    name: "Jehoram",
    aliases: ["Joram"],
    note: "Judah",
  },
  { id: "ahaziah-of-judah", name: "Ahaziah", note: "Judah" },
  { id: "joash-of-judah", name: "Joash", aliases: ["Jehoash"], note: "Judah" },
  { id: "amaziah", name: "Amaziah", note: "Judah" },
  { id: "uzziah", name: "Uzziah", aliases: ["Azariah"], note: "Judah" },
  { id: "jotham", name: "Jotham", note: "Judah" },
  { id: "ahaz", name: "Ahaz", note: "Judah" },
  { id: "hezekiah", name: "Hezekiah", note: "Judah" },
  { id: "manasseh", name: "Manasseh", note: "Judah" },
  { id: "amon", name: "Amon", note: "Judah" },
  { id: "josiah", name: "Josiah", note: "Judah" },
  { id: "jehoahaz-of-judah", name: "Jehoahaz", note: "Judah" },
  { id: "jehoiakim", name: "Jehoiakim", aliases: ["Eliakim"], note: "Judah" },
  {
    id: "jehoiachin",
    name: "Jehoiachin",
    aliases: ["Jeconiah", "Coniah"],
    note: "Judah",
  },
  { id: "zedekiah", name: "Zedekiah", aliases: ["Mattaniah"], note: "Judah" },

  // Israel, the northern kingdom
  { id: "jeroboam", name: "Jeroboam", note: "Israel" },
  { id: "nadab", name: "Nadab", note: "Israel" },
  { id: "baasha", name: "Baasha", note: "Israel" },
  { id: "elah", name: "Elah", note: "Israel" },
  { id: "zimri", name: "Zimri", note: "Israel" },
  { id: "omri", name: "Omri", note: "Israel" },
  { id: "ahab", name: "Ahab", note: "Israel" },
  { id: "ahaziah-of-israel", name: "Ahaziah", note: "Israel" },
  {
    id: "joram-of-israel",
    name: "Joram",
    aliases: ["Jehoram"],
    note: "Israel",
  },
  { id: "jehu", name: "Jehu", note: "Israel" },
  { id: "jehoahaz-of-israel", name: "Jehoahaz", note: "Israel" },
  {
    id: "jehoash-of-israel",
    name: "Jehoash",
    aliases: ["Joash"],
    note: "Israel",
  },
  { id: "jeroboam-ii", name: "Jeroboam II", note: "Israel" },
  { id: "zechariah-king-of-israel", name: "Zechariah", note: "Israel" },
  { id: "shallum", name: "Shallum", note: "Israel" },
  { id: "menahem", name: "Menahem", note: "Israel" },
  { id: "pekahiah", name: "Pekahiah", note: "Israel" },
  { id: "pekah", name: "Pekah", note: "Israel" },
  { id: "hoshea", name: "Hoshea", note: "Israel" },

  // Other nations
  {
    id: "tiglath-pileser",
    name: "Tiglath Pileser",
    aliases: ["Pul"],
    note: "Assyria",
  },
  { id: "shalmaneser", name: "Shalmaneser", note: "Assyria" },
  { id: "sennacherib", name: "Sennacherib", note: "Assyria" },
  { id: "nebuchadnezzar", name: "Nebuchadnezzar", note: "Babylon" },
  { id: "belshazzar", name: "Belshazzar", note: "Babylon" },
  { id: "cyrus", name: "Cyrus", note: "Persia" },
  { id: "darius", name: "Darius", note: "Persia" },
  { id: "ahasuerus", name: "Ahasuerus", aliases: ["Xerxes"], note: "Persia" },
  { id: "artaxerxes", name: "Artaxerxes", note: "Persia" },
  { id: "herod-the-great", name: "Herod the Great", note: "Judea" },
];

/** Append only: see src/data/schedule.ts. */
export const KING_PUZZLES: FigurePuzzle[] = [
  {
    figure: "saul",
    clues: [
      { kind: "Emojis", text: "🫏 🎵 🗡️ 😠", ref: "1 Samuel 9–31" },
      {
        kind: "Prophecy",
        text: "But now your kingdom will not continue.",
        ref: "1 Samuel 13:14",
      },
      {
        kind: "Quote",
        text: "I have played the fool, and have erred exceedingly.",
        ref: "1 Samuel 26:21",
      },
      {
        kind: "Feature",
        text: "Stood head and shoulders above everyone else.",
        ref: "1 Samuel 9:2",
      },
      {
        kind: "Feature",
        text: "Hid among the baggage when he was chosen as king.",
        ref: "1 Samuel 10:22",
      },
    ],
  },
  {
    figure: "david",
    clues: [
      {
        kind: "Quote",
        text: "I have sinned against Yahweh.",
        ref: "2 Samuel 12:13",
      },
      {
        kind: "Reign",
        text: "Became king at 30 and reigned for 40 years.",
        ref: "2 Samuel 5:4",
      },
      {
        kind: "Prophecy",
        text: "Your throne will be established forever.",
        ref: "2 Samuel 7:16",
      },
      {
        kind: "Feature",
        text: "Was the youngest of eight brothers.",
        ref: "1 Samuel 17:12–14",
      },
      { kind: "Emojis", text: "🐑 🎵 🪨 👑", ref: "1 Samuel 16–17" },
    ],
  },
  {
    figure: "solomon",
    clues: [
      {
        kind: "Reign",
        text: "Reigned in Jerusalem over all Israel for 40 years.",
        ref: "1 Kings 11:42",
      },
      { kind: "Emojis", text: "🐎 🦚 💍 🏛️", ref: "1 Kings 6–11" },
      {
        kind: "Prophecy",
        text: "I will surely tear the kingdom from you, and will give it to your servant.",
        ref: "1 Kings 11:11",
      },
      {
        kind: "Feature",
        text: "Spoke three thousand proverbs.",
        ref: "1 Kings 4:32",
      },
      {
        kind: "Quote",
        text: "Divide the living child in two, and give half to the one, and half to the other.",
        ref: "1 Kings 3:25",
      },
    ],
  },
  {
    figure: "rehoboam",
    clues: [
      {
        kind: "Reign",
        text: "Became king at 41 and reigned for 17 years.",
        ref: "1 Kings 14:21",
      },
      {
        kind: "Prophecy",
        text: "You shall not go up or fight against your brothers",
        ref: "1 Kings 12:24",
      },
      { kind: "Emojis", text: "👴 👦 🦂 💔", ref: "1 Kings 12:1–19" },
      {
        kind: "Feature",
        text: "Turned down the old men’s advice and listened to the friends he grew up with.",
        ref: "1 Kings 12:8",
      },
      {
        kind: "Quote",
        text: "My father chastised you with whips, but I will chastise you with scorpions.",
        ref: "1 Kings 12:11",
      },
    ],
  },
  {
    figure: "jeroboam",
    clues: [
      {
        kind: "Reign",
        text: "Reigned for 22 years.",
        ref: "1 Kings 14:20",
      },
      { kind: "Emojis", text: "👷 🧥 ✂️ 🐂", ref: "1 Kings 11:28–12:28" },
      {
        kind: "Feature",
        text: "His hand dried up when he stretched it out against a man of God.",
        ref: "1 Kings 13:4",
      },
      {
        kind: "Quote",
        text: "It is too much for you to go up to Jerusalem.",
        ref: "1 Kings 12:28",
      },
      {
        kind: "Prophecy",
        text: "I will tear the kingdom out of the hand of Solomon and will give ten tribes to you",
        ref: "1 Kings 11:31",
      },
    ],
  },
  {
    figure: "asa",
    clues: [
      {
        kind: "Prophecy",
        text: "from now on you will have wars.",
        ref: "2 Chronicles 16:9",
      },
      { kind: "Emojis", text: "🪓 🔥 👵 🦶", ref: "1 Kings 15:9–24" },
      {
        kind: "Quote",
        text: "Help us, Yahweh our God; for we rely on you",
        ref: "2 Chronicles 14:11",
      },
      {
        kind: "Reign",
        text: "Reigned for 41 years, and had diseased feet in his old age.",
        ref: "1 Kings 15:10, 23",
      },
      {
        kind: "Feature",
        text: "Removed Maacah from being queen, because of her idol.",
        ref: "1 Kings 15:13",
      },
    ],
  },
  {
    figure: "jehoshaphat",
    clues: [
      {
        kind: "Reign",
        text: "Became king at 35 and reigned for 25 years.",
        ref: "1 Kings 22:42",
      },
      {
        kind: "Emojis",
        text: "🚢 💥 ⚔️ 🎶",
        ref: "1 Kings 22:48; 2 Chronicles 20",
      },
      {
        kind: "Quote",
        text: "We don’t know what to do, but our eyes are on you.",
        ref: "2 Chronicles 20:12",
      },
      {
        kind: "Prophecy",
        text: "for the battle is not yours, but God’s.",
        ref: "2 Chronicles 20:15",
      },
      {
        kind: "Feature",
        text: "Sent singers out ahead of his army.",
        ref: "2 Chronicles 20:21",
      },
    ],
  },
  {
    figure: "joash-of-judah",
    clues: [
      {
        kind: "Prophecy",
        text: "Because you have forsaken Yahweh, he has also forsaken you.",
        ref: "2 Chronicles 24:20",
      },
      { kind: "Emojis", text: "👶 🤫 📦 🪙", ref: "2 Kings 11–12" },
      {
        kind: "Quote",
        text: "Why don’t you repair the damage to the house?",
        ref: "2 Kings 12:7",
      },
      {
        kind: "Reign",
        text: "Became king at 7 and reigned for 40 years.",
        ref: "2 Kings 11:21–12:1",
      },
      {
        kind: "Feature",
        text: "Was hidden in the temple for six years while Athaliah ruled.",
        ref: "2 Kings 11:3",
      },
    ],
  },
  {
    figure: "uzziah",
    clues: [
      {
        kind: "Verse",
        text: "for he loved farming.",
        ref: "2 Chronicles 26:10",
      },
      { kind: "Emojis", text: "🗼 🐄 🏹 🤒", ref: "2 Chronicles 26" },
      {
        kind: "Reign",
        text: "Became king at 16 and reigned for 52 years.",
        ref: "2 Chronicles 26:3",
      },
      {
        kind: "Feature",
        text: "Put machines on the towers of Jerusalem to shoot arrows and great stones.",
        ref: "2 Chronicles 26:15",
      },
      {
        kind: "Feature",
        text: "Became a leper when he tried to burn incense in the temple.",
        ref: "2 Chronicles 26:19",
      },
    ],
  },
  {
    figure: "ahaz",
    clues: [
      {
        kind: "Reign",
        text: "Became king at 20 and reigned for 16 years.",
        ref: "2 Kings 16:2",
      },
      {
        kind: "Quote",
        text: "I am your servant and your son.",
        ref: "2 Kings 16:7",
      },
      {
        kind: "Feature",
        text: "Had a copy made of an altar he saw in Damascus.",
        ref: "2 Kings 16:10",
      },
      {
        kind: "Quote",
        text: "I will not ask, neither will I tempt Yahweh.",
        ref: "Isaiah 7:12",
      },
      {
        kind: "Prophecy",
        text: "Behold, the virgin will conceive, and bear a son, and shall call his name Immanuel.",
        ref: "Isaiah 7:14",
      },
    ],
  },
  {
    figure: "hezekiah",
    clues: [
      { kind: "Emojis", text: "⛏️ 💧 🤒 ☀️", ref: "2 Kings 20:1–20" },
      {
        kind: "Reign",
        text: "Became king at 25 and reigned for 29 years.",
        ref: "2 Kings 18:2",
      },
      {
        kind: "Quote",
        text: "Isn’t it so, if peace and truth will be in my days?",
        ref: "2 Kings 20:19",
      },
      {
        kind: "Prophecy",
        text: "Set your house in order; for you will die, and not live.",
        ref: "2 Kings 20:1",
      },
      {
        kind: "Feature",
        text: "Broke up the bronze serpent that Moses had made.",
        ref: "2 Kings 18:4",
      },
    ],
  },
  {
    figure: "manasseh",
    clues: [
      {
        kind: "Prophecy",
        text: "I will wipe Jerusalem as a man wipes a dish",
        ref: "2 Kings 21:13",
      },
      { kind: "Emojis", text: "👦 🔮 ⛓️ 🙏", ref: "2 Chronicles 33:1–13" },
      {
        kind: "Feature",
        text: "Set up a carved image in the temple.",
        ref: "2 Kings 21:7",
      },
      {
        kind: "Feature",
        text: "Was taken to Babylon in chains, prayed, and was brought home again.",
        ref: "2 Chronicles 33:11–13",
      },
      {
        kind: "Reign",
        text: "Became king at 12 and reigned for 55 years, longer than any other king of Judah.",
        ref: "2 Kings 21:1",
      },
    ],
  },
  {
    figure: "josiah",
    clues: [
      {
        kind: "Emojis",
        text: "🔨 📜 😭 🏹",
        ref: "2 Kings 22; 2 Chronicles 35:23",
      },
      {
        kind: "Quote",
        text: "Go inquire of Yahweh for me, and for the people, and for all Judah",
        ref: "2 Kings 22:13",
      },
      {
        kind: "Feature",
        text: "Kept a Passover unlike any since the days of the judges.",
        ref: "2 Kings 23:22",
      },
      {
        kind: "Reign",
        text: "Became king at 8 and reigned for 31 years.",
        ref: "2 Kings 22:1",
      },
      {
        kind: "Prophecy",
        text: "Behold, a son will be born to David’s house, … by name.",
        ref: "1 Kings 13:2",
      },
    ],
  },
  {
    figure: "jehoiakim",
    clues: [
      {
        kind: "Reign",
        text: "Became king at 25 and reigned for 11 years.",
        ref: "2 Kings 23:36",
      },
      {
        kind: "Feature",
        text: "Was given a new name by the Pharaoh who made him king.",
        ref: "2 Kings 23:34",
      },
      {
        kind: "Prophecy",
        text: "He will be buried with the burial of a donkey",
        ref: "Jeremiah 22:19",
      },
      { kind: "Emojis", text: "❄️ 📜 🔪 🔥", ref: "Jeremiah 36:20–26" },
      {
        kind: "Feature",
        text: "Cut up Jeremiah’s scroll as it was read, and burned it piece by piece.",
        ref: "Jeremiah 36:23",
      },
    ],
  },
  {
    figure: "zedekiah",
    clues: [
      {
        kind: "Reign",
        text: "Became king at 21 and reigned for 11 years.",
        ref: "2 Kings 24:18",
      },
      {
        kind: "Quote",
        text: "Is there any word from Yahweh?",
        ref: "Jeremiah 37:17",
      },
      { kind: "Emojis", text: "🧱 🌙 🏃 👁️", ref: "2 Kings 25:1–7" },
      {
        kind: "Prophecy",
        text: "I will bring him to Babylon to the land of the Chaldeans; yet he will not see it, though he will die there.",
        ref: "Ezekiel 12:13",
      },
      {
        kind: "Feature",
        text: "Was king when Jerusalem fell, and was blinded and taken away in chains.",
        ref: "2 Kings 25:7",
      },
    ],
  },
  {
    figure: "ahab",
    clues: [
      {
        kind: "Reign",
        text: "Reigned in Samaria for 22 years.",
        ref: "1 Kings 16:29",
      },
      {
        kind: "Feature",
        text: "Went into battle in disguise, and was hit by an arrow shot at random.",
        ref: "1 Kings 22:30–34",
      },
      { kind: "Emojis", text: "☀️ 🍇 😤 🐕", ref: "1 Kings 17–22" },
      {
        kind: "Quote",
        text: "Is that you, you troubler of Israel?",
        ref: "1 Kings 18:17",
      },
      {
        kind: "Prophecy",
        text: "In the place where dogs licked the blood of Naboth, dogs will lick your blood, even yours.",
        ref: "1 Kings 21:19",
      },
    ],
  },
  {
    figure: "jehu",
    clues: [
      {
        kind: "Reign",
        text: "Reigned over Israel in Samaria for 28 years.",
        ref: "2 Kings 10:36",
      },
      {
        kind: "Prophecy",
        text: "your descendants shall sit on the throne of Israel to the fourth generation.",
        ref: "2 Kings 10:30",
      },
      {
        kind: "Quote",
        text: "Come with me, and see my zeal for Yahweh.",
        ref: "2 Kings 10:16",
      },
      { kind: "Emojis", text: "🫒 🏹 🪟 🐕", ref: "2 Kings 9" },
      {
        kind: "Feature",
        text: "Was known for driving his chariot furiously.",
        ref: "2 Kings 9:20",
      },
    ],
  },
  {
    figure: "sennacherib",
    clues: [
      {
        kind: "Feature",
        text: "Was killed by his own sons while he worshipped his god.",
        ref: "2 Kings 19:37",
      },
      {
        kind: "Prophecy",
        text: "By the way that he came, by the same he will return",
        ref: "2 Kings 19:33",
      },
      { kind: "Emojis", text: "🏰 ✉️ 👼 💀", ref: "2 Kings 18–19" },
      {
        kind: "Feature",
        text: "Captured all the fortified cities of Judah.",
        ref: "2 Kings 18:13",
      },
      {
        kind: "Feature",
        text: "Lost 185,000 men from his camp in one night.",
        ref: "2 Kings 19:35",
      },
    ],
  },
  {
    figure: "nebuchadnezzar",
    clues: [
      {
        kind: "Feature",
        text: "Gave high office to a young exile who explained a dream.",
        ref: "Daniel 2:48",
      },
      { kind: "Emojis", text: "💭 🗿 🌳 👑", ref: "Daniel 2–4" },
      {
        kind: "Prophecy",
        text: "You shall be made to eat grass as oxen.",
        ref: "Daniel 4:32",
      },
      {
        kind: "Reign",
        text: "Took Jerusalem and carried its people into exile.",
        ref: "2 Kings 24:10–14",
      },
      {
        kind: "Quote",
        text: "Is not this great Babylon, which I have built",
        ref: "Daniel 4:30",
      },
    ],
  },
  {
    figure: "belshazzar",
    clues: [
      {
        kind: "Feature",
        text: "Gave a feast for a thousand of his lords.",
        ref: "Daniel 5:1",
      },
      {
        kind: "Quote",
        text: "Whoever reads this writing, and shows me its interpretation, shall be clothed with purple",
        ref: "Daniel 5:7",
      },
      {
        kind: "Reign",
        text: "Was killed on the very night his downfall was announced.",
        ref: "Daniel 5:30",
      },
      {
        kind: "Prophecy",
        text: "you are weighed in the balances, and are found wanting.",
        ref: "Daniel 5:27",
      },
      { kind: "Emojis", text: "🍷 ✋ ✍️ 🧱", ref: "Daniel 5" },
    ],
  },
  {
    figure: "cyrus",
    clues: [
      { kind: "Emojis", text: "📜 🏺 🧳 🏗️", ref: "Ezra 1" },
      {
        kind: "Prophecy",
        text: "He is my shepherd, and shall perform all my pleasure",
        ref: "Isaiah 44:28",
      },
      {
        kind: "Feature",
        text: "Gave back the temple vessels that Nebuchadnezzar had taken.",
        ref: "Ezra 1:7",
      },
      {
        kind: "Quote",
        text: "Yahweh, the God of heaven, has given me all the kingdoms of the earth",
        ref: "Ezra 1:2",
      },
      {
        kind: "Feature",
        text: "Let the exiles go home to rebuild the temple in Jerusalem.",
        ref: "Ezra 1:3",
      },
    ],
  },
  {
    figure: "ahasuerus",
    clues: [
      {
        kind: "Feature",
        text: "Showed off his riches for 180 days.",
        ref: "Esther 1:4",
      },
      {
        kind: "Quote",
        text: "What shall be done to the man whom the king delights to honor?",
        ref: "Esther 6:6",
      },
      {
        kind: "Reign",
        text: "Reigned over 127 provinces, from India to Ethiopia.",
        ref: "Esther 1:1",
      },
      {
        kind: "Feature",
        text: "Couldn’t sleep, so he had the royal records read to him.",
        ref: "Esther 6:1",
      },
      { kind: "Emojis", text: "🍷 😴 💍 👸", ref: "Esther 1–8" },
    ],
  },
];
