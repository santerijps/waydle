import { ABOUT_CHARACTERS } from "./characters";

/**
 * A short note about each king and prophet with a puzzle, shown when the game
 * ends. Only those who aren't in CHARACTERS: the rest use ABOUT_CHARACTERS.
 */
export const ABOUT_FIGURES: Record<string, string> = {
  // Kings
  rehoboam:
    "Solomon's son. When the people asked for a lighter load he promised a heavier one, and ten tribes broke away. From then on Israel and Judah were two kingdoms.",
  jeroboam:
    "The first king of the northern kingdom of Israel. He set up golden calves in Bethel and Dan to keep his people from worshipping in Jerusalem, and later kings were judged by his sin.",
  asa: "A king of Judah who removed idols and trusted God against a huge Cushite army. Late in life he relied on Syria instead, and jailed the seer who told him it was wrong.",
  jehoshaphat:
    "A king of Judah, Asa's son, who sent teachers of the law through his cities. When a great army came against him he prayed, and his enemies destroyed each other.",
  "joash-of-judah":
    "Saved as a baby from his grandmother Athaliah, who had the royal family killed. He repaired the temple under the priest Jehoiada, but turned to idols after Jehoiada died.",
  uzziah:
    "A king of Judah, also called Azariah, who was successful in war, building and farming. He grew proud and entered the temple to burn incense, and had leprosy until he died.",
  ahaz: "A king of Judah who worshipped idols and paid Assyria to rescue him from his neighbours. Isaiah offered him a sign from God, and he refused to ask for one.",
  manasseh:
    "Hezekiah's son, remembered as one of Judah's worst kings. Chronicles tells how he humbled himself as a prisoner in Babylon, and removed his idols when he returned.",
  josiah:
    "A king of Judah who repaired the temple. When the book of the law was found there he tore his clothes, renewed the covenant and cleared the land of idols.",
  jehoiakim:
    "A son of Josiah, put on the throne by Pharaoh Necoh. He ignored Jeremiah's warnings and rebelled against Babylon, which soon brought an army to Jerusalem.",
  zedekiah:
    "The last king of Judah. He asked Jeremiah for advice in secret but was afraid to follow it. His revolt against Babylon ended with Jerusalem and the temple in ruins.",
  jehu: "An army commander anointed to end the family of Ahab. He killed King Joram and Jezebel and destroyed the worship of Baal in Israel, but kept the golden calves.",
  sennacherib:
    "The king of Assyria who invaded Judah in Hezekiah's time and mocked the God of Jerusalem. After a night of disaster in his camp, he went home to Nineveh.",
  belshazzar:
    "A ruler of Babylon who drank from the cups of the Jerusalem temple at a feast. A hand wrote on the wall, and Daniel read it as the end of his kingdom.",
  ahasuerus:
    "The king of Persia in the book of Esther, usually identified with Xerxes I. He made Esther his queen, and later let the Jews defend themselves against Haman's plot.",

  // Prophets
  micaiah:
    "A prophet in the days of Ahab and Jehoshaphat. While the court prophets promised victory, he foretold Ahab's death in battle and was put in prison for it.",
  huldah:
    "A prophetess in Jerusalem. When the book of the law was found in the temple, King Josiah's men came to her, and she confirmed that its warnings were true.",
  hosea:
    "A prophet to the northern kingdom of Israel in its last decades. His painful marriage to Gomer became a picture of God's love for a people who kept leaving him.",
  joel: "A prophet who saw a plague of locusts as a warning of the day of Yahweh. He called the people to return to God, and promised that the Spirit would be poured out.",
  amos: "A shepherd from Tekoa in Judah, sent to preach in the northern kingdom. He spoke against the rich who crushed the poor while keeping up their religious feasts.",
  micah:
    "A prophet from the country town of Moresheth, who spoke up for the poor against their rulers. He foretold a ruler who would come from Bethlehem.",
  nahum:
    "A prophet whose short book announces the fall of Nineveh, the capital of Assyria. His name means “comfort”: for Judah, the end of its oppressor was good news.",
  habakkuk:
    "A prophet who questioned God about why evil goes unpunished, and why Babylon should be the one to punish it. His book ends in a song of trust.",
  haggai:
    "A prophet to the Jews who had come home from Babylon. The rebuilding of the temple had stopped for years, and within weeks of his first message work began again.",
  zechariah:
    "A prophet who worked alongside Haggai when the temple was being rebuilt. His book is full of night visions, and the Gospels quote it in the story of Jesus' last week.",
  malachi:
    "A prophet in the time after the exile, when worship had grown careless. He argued with priests and people alike, and promised a messenger to prepare the way.",
  agabus:
    "A prophet of the early church. He foretold a famine, which led the believers in Antioch to send help to Judea, and later warned Paul of his arrest in Jerusalem.",
};

/** The note for a king or prophet, wherever it is kept. */
export function aboutFigure(id: string): string {
  return ABOUT_FIGURES[id] ?? ABOUT_CHARACTERS[id]!;
}
