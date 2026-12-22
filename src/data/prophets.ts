import type { Figure, FigurePuzzle } from "./figures";

/**
 * Every prophet the player can guess: people the Bible calls a prophet or
 * prophetess, and the writers of the prophetic books. People who are also in
 * CHARACTERS keep the same id.
 */
export const PROPHETS: Figure[] = [
  { id: "balaam", name: "Balaam" },
  { id: "moses", name: "Moses" },
  { id: "miriam", name: "Miriam" },
  { id: "deborah", name: "Deborah" },
  { id: "samuel", name: "Samuel" },
  { id: "gad", name: "Gad" },
  { id: "nathan", name: "Nathan" },
  { id: "ahijah", name: "Ahijah" },
  { id: "shemaiah", name: "Shemaiah" },
  { id: "elijah", name: "Elijah" },
  { id: "micaiah", name: "Micaiah" },
  { id: "elisha", name: "Elisha" },
  { id: "huldah", name: "Huldah" },
  { id: "isaiah", name: "Isaiah" },
  { id: "jeremiah", name: "Jeremiah" },
  { id: "ezekiel", name: "Ezekiel" },
  { id: "daniel", name: "Daniel", aliases: ["Belteshazzar"] },
  { id: "hosea", name: "Hosea" },
  { id: "joel", name: "Joel" },
  { id: "amos", name: "Amos" },
  { id: "obadiah", name: "Obadiah" },
  { id: "jonah", name: "Jonah" },
  { id: "micah", name: "Micah" },
  { id: "nahum", name: "Nahum" },
  { id: "habakkuk", name: "Habakkuk" },
  { id: "zephaniah", name: "Zephaniah" },
  { id: "haggai", name: "Haggai" },
  { id: "zechariah", name: "Zechariah" },
  { id: "malachi", name: "Malachi" },
  { id: "anna", name: "Anna" },
  { id: "john-the-baptist", name: "John the Baptist" },
  { id: "agabus", name: "Agabus" },
];

/** Append only: see src/data/schedule.ts. */
export const PROPHET_PUZZLES: FigurePuzzle[] = [
  {
    figure: "moses",
    clues: [
      {
        kind: "Quote",
        text: "I am slow of speech, and of a slow tongue.",
        ref: "Exodus 4:10",
      },
      {
        kind: "Feature",
        text: "Looked after his father-in-law’s sheep in Midian.",
        ref: "Exodus 3:1",
      },
      {
        kind: "Prophecy",
        text: "Yahweh your God will raise up to you a prophet from among you, of your brothers, like me.",
        ref: "Deuteronomy 18:15",
      },
      {
        kind: "Feature",
        text: "His face shone after he spoke with God.",
        ref: "Exodus 34:29",
      },
      { kind: "Emojis", text: "🧺 🔥 🐸 🌊", ref: "Exodus 2–14" },
    ],
  },
  {
    figure: "deborah",
    clues: [
      { kind: "Emojis", text: "⚖️ ⚔️ 🌧️ 🎶", ref: "Judges 4–5" },
      {
        kind: "Quote",
        text: "Hasn’t Yahweh gone out before you?",
        ref: "Judges 4:14",
      },
      {
        kind: "Feature",
        text: "An army commander refused to go into battle without this prophet.",
        ref: "Judges 4:8",
      },
      {
        kind: "Prophecy",
        text: "Yahweh will sell Sisera into a woman’s hand.",
        ref: "Judges 4:9",
      },
      {
        kind: "Feature",
        text: "Judged Israel under a palm tree.",
        ref: "Judges 4:5",
      },
    ],
  },
  {
    figure: "samuel",
    clues: [
      {
        kind: "Quote",
        text: "to obey is better than sacrifice",
        ref: "1 Samuel 15:22",
      },
      {
        kind: "Prophecy",
        text: "Yahweh has sought for himself a man after his own heart",
        ref: "1 Samuel 13:14",
      },
      {
        kind: "Feature",
        text: "Was given a little robe by his mother every year.",
        ref: "1 Samuel 2:19",
      },
      { kind: "Emojis", text: "👦 🛏️ 👂 🫒", ref: "1 Samuel 3; 16:13" },
      {
        kind: "Feature",
        text: "Anointed the first two kings of Israel.",
        ref: "1 Samuel 10:1; 16:13",
      },
    ],
  },
  {
    figure: "nathan",
    clues: [
      {
        kind: "Prophecy",
        text: "the sword will never depart from your house",
        ref: "2 Samuel 12:10",
      },
      { kind: "Emojis", text: "🏠 🐑 👉 👑", ref: "2 Samuel 7; 12" },
      {
        kind: "Feature",
        text: "Helped Bathsheba make sure that her son became king.",
        ref: "1 Kings 1:11–14",
      },
      {
        kind: "Feature",
        text: "Told a king a story about a poor man’s only lamb.",
        ref: "2 Samuel 12:1–4",
      },
      { kind: "Quote", text: "You are the man!", ref: "2 Samuel 12:7" },
    ],
  },
  {
    figure: "elijah",
    clues: [
      {
        kind: "Prophecy",
        text: "there shall not be dew nor rain these years, but according to my word.",
        ref: "1 Kings 17:1",
      },
      { kind: "Emojis", text: "🐦 🍞 ⛰️ 🧥", ref: "1 Kings 17–19" },
      {
        kind: "Feature",
        text: "Ran ahead of a king’s chariot all the way to Jezreel.",
        ref: "1 Kings 18:46",
      },
      {
        kind: "Quote",
        text: "How long will you waver between the two sides?",
        ref: "1 Kings 18:21",
      },
      {
        kind: "Feature",
        text: "Was taken up to heaven in a whirlwind.",
        ref: "2 Kings 2:11",
      },
    ],
  },
  {
    figure: "micaiah",
    clues: [
      {
        kind: "Quote",
        text: "As Yahweh lives, what Yahweh says to me, that I will speak.",
        ref: "1 Kings 22:14",
      },
      {
        kind: "Prophecy",
        text: "I saw all Israel scattered on the mountains, as sheep that have no shepherd.",
        ref: "1 Kings 22:17",
      },
      { kind: "Emojis", text: "🗣️ 👋 ⛓️ 🍞", ref: "1 Kings 22:13–27" },
      {
        kind: "Feature",
        text: "Was hated by a king for never prophesying anything good about him.",
        ref: "1 Kings 22:8",
      },
      {
        kind: "Feature",
        text: "Contradicted about 400 other prophets, who all promised Ahab victory.",
        ref: "1 Kings 22:6",
      },
    ],
  },
  {
    figure: "elisha",
    clues: [
      {
        kind: "Feature",
        text: "Was ploughing with twelve yoke of oxen when he was called.",
        ref: "1 Kings 19:19",
      },
      {
        kind: "Prophecy",
        text: "Tomorrow about this time a seah of fine flour will be sold for a shekel",
        ref: "2 Kings 7:1",
      },
      { kind: "Emojis", text: "🐻 🫙 🍲 🪓", ref: "2 Kings 2–6" },
      {
        kind: "Feature",
        text: "Told a Syrian commander to wash in the Jordan seven times.",
        ref: "2 Kings 5:10",
      },
      {
        kind: "Quote",
        text: "Please let a double portion of your spirit be on me.",
        ref: "2 Kings 2:9",
      },
    ],
  },
  {
    figure: "huldah",
    clues: [
      {
        kind: "Prophecy",
        text: "I will bring evil on this place and on its inhabitants",
        ref: "2 Kings 22:16",
      },
      { kind: "Emojis", text: "👗 🏙️ 📜 👩", ref: "2 Kings 22:14–20" },
      {
        kind: "Prophecy",
        text: "you will be gathered to your grave in peace.",
        ref: "2 Kings 22:20",
      },
      {
        kind: "Feature",
        text: "Was married to the keeper of the wardrobe.",
        ref: "2 Kings 22:14",
      },
      {
        kind: "Feature",
        text: "Was asked about the book of the law that was found in Josiah’s day.",
        ref: "2 Kings 22:11–14",
      },
    ],
  },
  {
    figure: "isaiah",
    clues: [
      {
        kind: "Feature",
        text: "Walked naked and barefoot for three years as a sign.",
        ref: "Isaiah 20:3",
      },
      {
        kind: "Feature",
        text: "Had a son named Maher Shalal Hash Baz.",
        ref: "Isaiah 8:3",
      },
      { kind: "Emojis", text: "👑 🔥 👄 📜", ref: "Isaiah 6" },
      {
        kind: "Prophecy",
        text: "For to us a child is born. To us a son is given",
        ref: "Isaiah 9:6",
      },
      { kind: "Quote", text: "Here I am. Send me!", ref: "Isaiah 6:8" },
    ],
  },
  {
    figure: "jeremiah",
    clues: [
      {
        kind: "Emojis",
        text: "🏺 🧺 😢 📜",
        ref: "Jeremiah 9:1; 18:3–4; 24:1; 36:2",
      },
      {
        kind: "Feature",
        text: "Was told not to marry or have children.",
        ref: "Jeremiah 16:2",
      },
      {
        kind: "Prophecy",
        text: "these nations will serve the king of Babylon seventy years.",
        ref: "Jeremiah 25:11",
      },
      {
        kind: "Quote",
        text: "Behold, I don’t know how to speak; for I am a child.",
        ref: "Jeremiah 1:6",
      },
      {
        kind: "Feature",
        text: "Was let down by ropes into a cistern and sank in the mud.",
        ref: "Jeremiah 38:6",
      },
    ],
  },
  {
    figure: "ezekiel",
    clues: [
      { kind: "Quote", text: "Lord Yahweh, you know.", ref: "Ezekiel 37:3" },
      {
        kind: "Prophecy",
        text: "I will also give you a new heart, and I will put a new spirit within you.",
        ref: "Ezekiel 36:26",
      },
      {
        kind: "Feature",
        text: "Ate a scroll that tasted as sweet as honey.",
        ref: "Ezekiel 3:3",
      },
      {
        kind: "Feature",
        text: "Lay on his left side for 390 days.",
        ref: "Ezekiel 4:4–5",
      },
      { kind: "Emojis", text: "🛞 👀 🌬️ 🦴", ref: "Ezekiel 1; 37" },
    ],
  },
  {
    figure: "daniel",
    clues: [
      {
        kind: "Prophecy",
        text: "the God of heaven will set up a kingdom which will never be destroyed",
        ref: "Daniel 2:44",
      },
      {
        kind: "Feature",
        text: "Asked to be given only vegetables and water.",
        ref: "Daniel 1:12",
      },
      {
        kind: "Feature",
        text: "Knelt and prayed three times a day, even when it was against the law.",
        ref: "Daniel 6:10",
      },
      { kind: "Emojis", text: "💭 🐏 🐐 👑", ref: "Daniel 2; 8" },
      {
        kind: "Quote",
        text: "My God has sent his angel, and has shut the lions’ mouths",
        ref: "Daniel 6:22",
      },
    ],
  },
  {
    figure: "hosea",
    clues: [
      {
        kind: "Prophecy",
        text: "For they sow the wind, and they will reap the whirlwind.",
        ref: "Hosea 8:7",
      },
      {
        kind: "Quote",
        text: "For I desire mercy, and not sacrifice",
        ref: "Hosea 6:6",
      },
      { kind: "Emojis", text: "💍 💔 🪙 🌾", ref: "Hosea 1–3" },
      {
        kind: "Feature",
        text: "Had a son whose name meant “not my people”.",
        ref: "Hosea 1:9",
      },
      {
        kind: "Feature",
        text: "Was told to marry an unfaithful woman, as a picture of Israel.",
        ref: "Hosea 1:2",
      },
    ],
  },
  {
    figure: "joel",
    clues: [
      {
        kind: "Feature",
        text: "Was the son of Pethuel.",
        ref: "Joel 1:1",
      },
      {
        kind: "Quote",
        text: "Tear your heart, and not your garments",
        ref: "Joel 2:13",
      },
      { kind: "Emojis", text: "🦗 🌾 📯 🌙", ref: "Joel 1–2" },
      {
        kind: "Prophecy",
        text: "I will pour out my Spirit on all flesh",
        ref: "Joel 2:28",
      },
      {
        kind: "Feature",
        text: "Was quoted by Peter on the day of Pentecost.",
        ref: "Acts 2:16",
      },
    ],
  },
  {
    figure: "amos",
    clues: [
      {
        kind: "Prophecy",
        text: "not a famine of bread, nor a thirst for water, but of hearing Yahweh’s words.",
        ref: "Amos 8:11",
      },
      { kind: "Emojis", text: "🦁 📏 🧺 🐑", ref: "Amos 1:1; 3:8; 7:7; 8:1" },
      {
        kind: "Feature",
        text: "Had his visions two years before an earthquake.",
        ref: "Amos 1:1",
      },
      {
        kind: "Quote",
        text: "let justice roll on like rivers",
        ref: "Amos 5:24",
      },
      {
        kind: "Feature",
        text: "Was a herdsman who also grew sycamore figs.",
        ref: "Amos 7:14",
      },
    ],
  },
  {
    figure: "jonah",
    clues: [
      {
        kind: "Quote",
        text: "Salvation belongs to Yahweh.",
        ref: "Jonah 2:9",
      },
      { kind: "Emojis", text: "🌿 🐛 ☀️ 😠", ref: "Jonah 4" },
      {
        kind: "Feature",
        text: "Slept below deck through a violent storm.",
        ref: "Jonah 1:5",
      },
      {
        kind: "Prophecy",
        text: "In forty days, Nineveh will be overthrown!",
        ref: "Jonah 3:4",
      },
      {
        kind: "Feature",
        text: "Spent three days and nights inside a huge fish.",
        ref: "Jonah 1:17",
      },
    ],
  },
  {
    figure: "micah",
    clues: [
      { kind: "Emojis", text: "⚖️ 🐑 ⛰️ 🏘️", ref: "Micah 2:12; 3:9; 4:1; 5:2" },
      { kind: "Quote", text: "I will howl like the jackals", ref: "Micah 1:8" },
      {
        kind: "Feature",
        text: "Was quoted a century later to save another prophet’s life.",
        ref: "Jeremiah 26:18–19",
      },
      {
        kind: "Quote",
        text: "What does Yahweh require of you, but to act justly",
        ref: "Micah 6:8",
      },
      {
        kind: "Prophecy",
        text: "But you, Bethlehem Ephrathah, being small among the clans of Judah",
        ref: "Micah 5:2",
      },
    ],
  },
  {
    figure: "nahum",
    clues: [
      {
        kind: "Quote",
        text: "Yahweh is good, a stronghold in the day of trouble",
        ref: "Nahum 1:7",
      },
      { kind: "Emojis", text: "🛡️ 🌊 🦁 🔥", ref: "Nahum 2" },
      { kind: "Feature", text: "Came from Elkosh.", ref: "Nahum 1:1" },
      {
        kind: "Prophecy",
        text: "Nineveh is laid waste! Who will mourn for her?",
        ref: "Nahum 3:7",
      },
      {
        kind: "Feature",
        text: "Announced the fall of the city that had once repented at Jonah’s preaching.",
        ref: "Nahum 1:1; Jonah 3:10",
      },
    ],
  },
  {
    figure: "habakkuk",
    clues: [
      {
        kind: "Quote",
        text: "Yahweh, how long will I cry, and you will not hear?",
        ref: "Habakkuk 1:2",
      },
      { kind: "Emojis", text: "👀 🌳 🦌 🎶", ref: "Habakkuk 2:1; 3:17–19" },
      {
        kind: "Prophecy",
        text: "For, behold, I raise up the Chaldeans, that bitter and hasty nation",
        ref: "Habakkuk 1:6",
      },
      {
        kind: "Feature",
        text: "Stood at his watch post, waiting for God to answer his complaint.",
        ref: "Habakkuk 2:1",
      },
      {
        kind: "Quote",
        text: "the righteous will live by his faith.",
        ref: "Habakkuk 2:4",
      },
    ],
  },
  {
    figure: "haggai",
    clues: [
      { kind: "Quote", text: "Consider your ways.", ref: "Haggai 1:5" },
      { kind: "Emojis", text: "🌾 👛 🕳️ 🪵", ref: "Haggai 1:6–8" },
      {
        kind: "Feature",
        text: "Prophesied in the second year of King Darius.",
        ref: "Haggai 1:1",
      },
      {
        kind: "Prophecy",
        text: "The latter glory of this house will be greater than the former",
        ref: "Haggai 2:9",
      },
      {
        kind: "Feature",
        text: "Told the returned exiles to stop panelling their own houses and rebuild the temple.",
        ref: "Haggai 1:4–8",
      },
    ],
  },
  {
    figure: "zechariah",
    clues: [
      { kind: "Emojis", text: "🐎 📏 🕯️ 🫒", ref: "Zechariah 1–4" },
      {
        kind: "Quote",
        text: "Not by might, nor by power, but by my Spirit",
        ref: "Zechariah 4:6",
      },
      {
        kind: "Feature",
        text: "Saw a man on a red horse among myrtle trees.",
        ref: "Zechariah 1:8",
      },
      {
        kind: "Feature",
        text: "Saw a huge flying scroll.",
        ref: "Zechariah 5:1–2",
      },
      {
        kind: "Prophecy",
        text: "Behold, your King comes to you! … lowly, and riding on a donkey",
        ref: "Zechariah 9:9",
      },
    ],
  },
  {
    figure: "malachi",
    clues: [
      {
        kind: "Quote",
        text: "Don’t we all have one father?",
        ref: "Malachi 2:10",
      },
      { kind: "Emojis", text: "🐑 🔥 🧼 ☀️", ref: "Malachi 1:8; 3:2; 4:2" },
      {
        kind: "Feature",
        text: "Challenged the people to bring the whole tithe into the storehouse.",
        ref: "Malachi 3:10",
      },
      {
        kind: "Prophecy",
        text: "Behold, I will send you Elijah the prophet",
        ref: "Malachi 4:5",
      },
      {
        kind: "Feature",
        text: "Gave his name to the last book of the Old Testament.",
        ref: "Malachi 1:1",
      },
    ],
  },
  {
    figure: "john-the-baptist",
    clues: [
      {
        kind: "Feature",
        text: "Leaped in his mother’s womb.",
        ref: "Luke 1:41",
      },
      {
        kind: "Quote",
        text: "He must increase, but I must decrease.",
        ref: "John 3:30",
      },
      {
        kind: "Prophecy",
        text: "He will baptize you in the Holy Spirit",
        ref: "Matthew 3:11",
      },
      {
        kind: "Feature",
        text: "Was beheaded after a girl danced for the king.",
        ref: "Mark 6:22–27",
      },
      { kind: "Emojis", text: "🐪 🦗 🍯 🌊", ref: "Matthew 3:4–6" },
    ],
  },
  {
    figure: "agabus",
    clues: [
      {
        kind: "Feature",
        text: "Travelled from Jerusalem to Antioch.",
        ref: "Acts 11:27–28",
      },
      { kind: "Emojis", text: "🌾 🚫 🪢 ✋", ref: "Acts 11:28; 21:11" },
      {
        kind: "Feature",
        text: "Foretold a great famine, which came in the days of Claudius.",
        ref: "Acts 11:28",
      },
      {
        kind: "Prophecy",
        text: "So will the Jews at Jerusalem bind the man who owns this belt",
        ref: "Acts 21:11",
      },
      {
        kind: "Feature",
        text: "Tied up his own feet and hands with Paul’s belt.",
        ref: "Acts 21:11",
      },
    ],
  },
];
