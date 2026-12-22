/**
 * Where the Bible tells about each king and prophet with a puzzle, shown under
 * the name when the game ends. Keyed by figure id, one entry per book, in
 * Bible order. Only the main passages: passing mentions are left out, as the
 * list has to stay a line or two long. A prophet's own book is listed whole.
 */
export const PASSAGES: Record<string, readonly string[]> = {
  // Kings
  saul: ["1 Samuel 9–31", "1 Chronicles 10"],
  david: [
    "1 Samuel 16–31",
    "2 Samuel 1–24",
    "1 Kings 1:1–2:11",
    "1 Chronicles 11–29",
  ],
  solomon: ["1 Kings 1–11", "1 Chronicles 22; 28–29", "2 Chronicles 1–9"],
  rehoboam: ["1 Kings 12:1–24; 14:21–31", "2 Chronicles 10–12"],
  jeroboam: ["1 Kings 11:26–14:20", "2 Chronicles 10; 13:1–20"],
  asa: ["1 Kings 15:9–24", "2 Chronicles 14–16"],
  jehoshaphat: ["1 Kings 22", "2 Kings 3", "2 Chronicles 17–20"],
  "joash-of-judah": ["2 Kings 11–12", "2 Chronicles 22:10–24:27"],
  uzziah: ["2 Kings 15:1–7", "2 Chronicles 26"],
  ahaz: ["2 Kings 16", "2 Chronicles 28", "Isaiah 7"],
  hezekiah: ["2 Kings 18–20", "2 Chronicles 29–32", "Isaiah 36–39"],
  manasseh: ["2 Kings 21:1–18", "2 Chronicles 33:1–20"],
  josiah: ["2 Kings 22:1–23:30", "2 Chronicles 34–35"],
  jehoiakim: [
    "2 Kings 23:34–24:6",
    "2 Chronicles 36:4–8",
    "Jeremiah 22:18–19; 26; 36",
  ],
  zedekiah: [
    "2 Kings 24:17–25:7",
    "2 Chronicles 36:10–13",
    "Jeremiah 21; 34; 37–39; 52:1–11",
  ],
  ahab: ["1 Kings 16:29–22:40", "2 Chronicles 18"],
  jehu: ["2 Kings 9–10", "2 Chronicles 22:7–9"],
  sennacherib: ["2 Kings 18:13–19:37", "2 Chronicles 32:1–22", "Isaiah 36–37"],
  nebuchadnezzar: [
    "2 Kings 24–25",
    "2 Chronicles 36:6–13",
    "Jeremiah 39; 52",
    "Daniel 1–4",
  ],
  belshazzar: ["Daniel 5"],
  cyrus: ["2 Chronicles 36:22–23", "Ezra 1; 5:13–6:5", "Isaiah 44:28–45:13"],
  ahasuerus: ["Esther 1–10"],

  // Prophets
  moses: ["Exodus 2–40", "Leviticus 1–27", "Numbers 1–36", "Deuteronomy 1–34"],
  deborah: ["Judges 4–5"],
  samuel: ["1 Samuel 1–3; 7–16; 19:18–24; 28:3–20"],
  nathan: ["2 Samuel 7; 12:1–25", "1 Kings 1", "1 Chronicles 17"],
  elijah: ["1 Kings 17–19; 21:17–29", "2 Kings 1:1–2:12"],
  micaiah: ["1 Kings 22:1–28", "2 Chronicles 18:1–27"],
  elisha: ["1 Kings 19:16–21", "2 Kings 2:1–9:3; 13:14–21"],
  huldah: ["2 Kings 22:14–20", "2 Chronicles 34:22–28"],
  isaiah: ["2 Kings 19–20", "Isaiah 1–66"],
  jeremiah: ["2 Chronicles 35:25; 36:12–22", "Jeremiah 1–52"],
  ezekiel: ["Ezekiel 1–48"],
  daniel: ["Daniel 1–12"],
  hosea: ["Hosea 1–14"],
  joel: ["Joel 1–3", "Acts 2:16–21"],
  amos: ["Amos 1–9"],
  jonah: ["2 Kings 14:25", "Jonah 1–4", "Matthew 12:39–41"],
  micah: ["Jeremiah 26:18–19", "Micah 1–7"],
  nahum: ["Nahum 1–3"],
  habakkuk: ["Habakkuk 1–3"],
  haggai: ["Ezra 5:1; 6:14", "Haggai 1–2"],
  zechariah: ["Ezra 5:1; 6:14", "Zechariah 1–14"],
  malachi: ["Malachi 1–4"],
  "john-the-baptist": [
    "Matthew 3; 11:1–19; 14:1–12",
    "Mark 1:1–11; 6:14–29",
    "Luke 1; 3:1–20; 7:18–35",
    "John 1:6–37; 3:22–36",
  ],
  agabus: ["Acts 11:27–30; 21:10–14"],
};
