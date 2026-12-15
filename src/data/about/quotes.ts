import type { Quote } from "../quotes";

/** A quote's key: its book and reference, e.g. "Genesis 3:12". */
export function quoteKey(q: Pick<Quote, "book" | "ref">): string {
  return `${q.book} ${q.ref}`;
}

/**
 * What was happening when each quote in QUOTES was said, shown when a Quote
 * game ends. Keyed by quoteKey; test/content.test.ts checks that every quote
 * has one.
 */
export const ABOUT_QUOTES: Record<string, string> = {
  // Old Testament
  "Genesis 3:12":
    "When God asked whether he had eaten from the forbidden tree, Adam blamed Eve, and in a way God too, for giving him the woman.",
  "Genesis 3:13":
    "Asked what she had done, Eve passed the blame on to the serpent. God then pronounced the consequences of the fall.",
  "Genesis 9:25":
    "After the flood, Noah planted a vineyard and got drunk. His son Ham saw him lying uncovered, and when Noah woke he cursed Ham's son Canaan.",
  "Genesis 18:12":
    "Three visitors came to Abraham's tent and promised that Sarah would have a son within a year. Listening at the entrance, she laughed to herself.",
  "Genesis 22:8":
    "Climbing Mount Moriah with the wood and the knife, Isaac asked where the lamb was. Abraham's answer came true when a ram was found caught in a thicket.",
  "Genesis 27:22":
    "Blind and old, Isaac felt the goatskins Rebekah had put on Jacob's hands. He was suspicious of the voice, but he gave Jacob the blessing meant for Esau.",
  "Genesis 32:26":
    "Alone by the Jabbok the night before meeting Esau, Jacob wrestled with a man until daybreak. He refused to let go without a blessing and was renamed Israel.",
  "Genesis 50:20":
    "After Jacob died, Joseph's brothers feared he would take revenge for selling him into slavery. Joseph wept and reassured them that God had turned it to good.",
  "Exodus 3:11":
    "At the burning bush, God sent Moses back to Egypt to bring Israel out. Moses' first reply was to doubt himself, and God answered, “Certainly I will be with you.”",
  "Exodus 15:21":
    "After Israel crossed the Red Sea and Pharaoh's army drowned, Miriam took a tambourine and led the women in singing and dancing.",
  "Exodus 32:24":
    "Moses came down from Sinai to find the people worshipping a golden calf. Aaron, who had made it, gave him this lame excuse.",
  "Joshua 24:15":
    "In his farewell speech at Shechem, the aged Joshua challenged Israel to choose whom they would serve, and declared his own household's choice.",
  "Judges 4:14":
    "Deborah gave Barak the signal to lead ten thousand men down Mount Tabor against Sisera's chariots. The enemy army was routed.",
  "Judges 6:15":
    "An angel found Gideon threshing wheat in a winepress, hiding from the Midianites, and called him a mighty man of valour. Gideon protested that he was the least of the least.",
  "Judges 16:28":
    "Blinded and mocked by the Philistines at a feast for Dagon, Samson stood between the temple pillars and prayed for strength one last time.",
  "Ruth 1:16":
    "Naomi urged her widowed daughters-in-law to go back to their families in Moab. Orpah left, but Ruth clung to Naomi with this famous pledge.",
  "1 Samuel 3:10":
    "The boy Samuel, sleeping in the house of God at Shiloh, heard a voice call his name three times. Eli told him how to answer when it came again.",
  "1 Samuel 15:24":
    "Saul spared King Agag and the best of the Amalekites' livestock, against God's command. Confronted by Samuel, he admitted his sin, but he had lost the kingdom.",
  "1 Samuel 17:10":
    "Twice a day for forty days, Goliath stood in the Valley of Elah and challenged Israel to send out a champion. No one dared until David came.",
  "1 Samuel 17:45":
    "David's reply to Goliath's taunts as he ran to meet him with a sling and five stones. A moment later the giant fell.",
  "1 Kings 3:9":
    "God appeared to the young king Solomon in a dream at Gibeon and told him to ask for anything. He asked for wisdom, and God gave him riches and honour as well.",
  "1 Kings 18:21":
    "Elijah gathered the people and Baal's prophets on Mount Carmel and challenged them to choose. The contest ended with fire from heaven on Elijah's altar.",
  "1 Kings 21:7":
    "King Ahab sulked because Naboth would not sell his family vineyard. Jezebel mocked him and arranged false charges that got Naboth stoned to death.",
  "2 Kings 2:9":
    "Before Elijah was taken up, he asked Elisha what he could do for him. Elisha asked for the firstborn's share of his master's spirit.",
  "Nehemiah 6:3":
    "As the walls of Jerusalem neared completion, Sanballat and Geshem invited Nehemiah to a meeting to harm him. He sent this reply four times.",
  "Esther 4:16":
    "Mordecai urged Esther to plead with the king against Haman's decree. Anyone who approached the king unsummoned could be put to death, so she asked the Jews to fast for her first.",
  "Daniel 4:30":
    "Walking on his palace roof, Nebuchadnezzar boasted of his own glory. Before he had finished speaking, he was driven out to live like an animal until he acknowledged God.",
  "Daniel 6:22":
    "King Darius hurried to the lions' den at dawn and called out to Daniel. Daniel answered from inside, unharmed.",
  "Jonah 1:12":
    "Fleeing from God on a ship bound for Tarshish, Jonah admitted the storm was his fault. The sailors threw him overboard, the sea grew calm, and a great fish swallowed him.",
  "Matthew 2:8":
    "Herod secretly sent the wise men to Bethlehem, pretending he wanted to worship the child too. Warned in a dream, they went home another way.",
  "Matthew 16:16":
    "Near Caesarea Philippi, Jesus asked his disciples who they said he was. Peter answered, and Jesus called him blessed.",
  "Matthew 26:15":
    "Judas went to the chief priests and offered to hand Jesus over. They paid him thirty pieces of silver.",
  "Luke 1:38":
    "Gabriel told Mary she would conceive by the Holy Spirit and bear the Son of God. She accepted, and the angel left her.",
  "Luke 10:40":
    "Jesus was a guest in Martha's home while her sister Mary sat at his feet listening. Jesus told Martha that Mary had chosen the good part.",
  "Luke 19:8":
    "After Jesus invited himself to Zacchaeus' house in Jericho, the crowd grumbled. Zacchaeus stood up and promised to give and to repay fourfold.",
  "John 1:29":
    "John the Baptist saw Jesus coming towards him at the Jordan and pointed him out. The next day two of his disciples followed Jesus.",
  "John 1:41":
    "After spending a day with Jesus, Andrew went first to find his brother Simon and brought him to Jesus.",
  "John 3:4":
    "Nicodemus came to Jesus at night and was told that no one can see the kingdom of God without being born again. He took the words literally.",
  "John 14:6":
    "At the Last Supper, Jesus told his disciples he was going to prepare a place for them. Thomas asked how they could know the way, and this was the answer.",
  "John 18:38":
    "Jesus told Pilate he had come to testify to the truth. Pilate asked this and then went out to tell the crowd he found no case against him.",
  "John 20:13":
    "Weeping outside the empty tomb, Mary Magdalene answered two angels. Turning, she saw Jesus, but did not recognise him until he said her name.",
  "John 20:25":
    "Thomas was absent when the risen Jesus appeared to the disciples. A week later Jesus came again and invited him to touch his wounds.",
  "Acts 7:60":
    "Stephen's last words, spoken on his knees as he was being stoned outside Jerusalem. A young man named Saul was watching and approved.",
  "Acts 16:15":
    "After Lydia and her household were baptised at Philippi, she urged Paul and his companions to stay in her home, and they did.",
  "Philippians 4:13":
    "Writing from prison, Paul thanked the Philippians for their gift and said he had learned to be content in plenty and in need.",

  // Added later: Old Testament
  "Genesis 4:9":
    "After Cain killed Abel in the field, God asked him where his brother was. Cain lied, and the ground cried out with Abel's blood.",
  "Genesis 16:13":
    "Pregnant Hagar fled into the desert from Sarai's harsh treatment. An angel met her at a spring and told her to name her son Ishmael, and she named God in return.",
  "Genesis 25:32":
    "Esau came in from the field famished and asked Jacob for some of his red stew. Jacob asked for his birthright in exchange, and Esau agreed.",
  "Genesis 27:13":
    "Rebekah told Jacob to disguise himself as Esau to get Isaac's blessing. When Jacob feared being cursed, she offered to take the curse herself.",
  "Genesis 30:1":
    "Rachel watched her sister Leah bear son after son to Jacob, while she had none. In her jealousy she turned on Jacob.",
  "Numbers 13:30":
    "The twelve spies returned from Canaan, and ten said the land's people were giants. Caleb quieted the crowd and urged them to go in at once.",
  "Numbers 22:29":
    "Balaam's donkey turned off the road three times, and he beat her each time. When she spoke, he answered as if it were quite normal, until he saw the angel with a sword.",
  "Ruth 1:21":
    "When Naomi returned to Bethlehem, the women hardly recognised her. Having lost her husband and sons, she asked to be called Mara, meaning bitter.",
  "1 Samuel 1:27":
    "Hannah brought the young Samuel to Eli at Shiloh, the boy she had once prayed for there in tears, and gave him to serve God for life.",
  "1 Samuel 3:9":
    "When Samuel came to Eli for the third time, the old priest realised it was God calling the boy and told him how to answer.",
  "1 Samuel 14:6":
    "Jonathan and his armour-bearer slipped away to attack a Philistine outpost on their own. Their raid set off panic and a great Israelite victory.",
  "2 Samuel 11:5":
    "Bathsheba's message to King David, who had slept with her while her husband Uriah was at war. David's cover-up led to Uriah's death.",
  "2 Samuel 12:7":
    "Nathan told David about a rich man who took a poor man's only lamb. David was furious, and Nathan turned the story on him.",
  "2 Samuel 15:4":
    "Absalom stood by the city gate, intercepting people who came to the king for justice. In this way he stole the hearts of Israel before rebelling.",
  "1 Kings 10:7":
    "After seeing Solomon's wisdom, his palace and the temple worship, the queen of Sheba admitted the reports had not told her the half of it.",
  "1 Kings 18:17":
    "After three years of drought, Elijah met King Ahab, who greeted him with this accusation. Elijah answered that Ahab was the real troubler.",
  "2 Kings 5:12":
    "Elisha told Naaman to wash seven times in the Jordan. Naaman stormed off insulted, until his servants persuaded him to try, and he was healed.",
  "2 Kings 20:3":
    "Isaiah told the gravely ill Hezekiah to set his house in order. The king turned his face to the wall, prayed and wept, and God added fifteen years to his life.",
  "Ezra 1:2":
    "The opening of Cyrus's decree, which let the exiled Jews return to Jerusalem and rebuild the house of God.",
  "Ezra 9:6":
    "Ezra learned that the returned exiles had intermarried with surrounding peoples. He tore his clothes and prayed this prayer of confession.",
  "Esther 4:14":
    "Mordecai's reply when Esther hesitated to risk going to the king. He reminded her that she might have become queen for exactly this moment.",
  "Isaiah 6:8":
    "In the temple Isaiah saw God on a throne and seraphim crying “Holy, holy, holy”. After his lips were touched with a burning coal, he heard God ask whom to send.",
  "Jeremiah 1:6":
    "God told the young Jeremiah he had been appointed a prophet before he was born. Jeremiah protested, and God touched his mouth and gave him words.",
  "Ezekiel 37:3":
    "In a vision, God set Ezekiel in a valley full of dry bones and asked if they could live. Ezekiel prophesied, and the bones came together and rose up.",

  // Added later: New Testament
  "Luke 1:18":
    "The angel Gabriel told Zechariah in the temple that his wife Elizabeth would bear a son. For doubting, he was unable to speak until John was born.",
  "Luke 1:42":
    "When Mary arrived to visit her relative Elizabeth, the baby leapt in Elizabeth's womb. Filled with the Holy Spirit, she greeted Mary with a loud cry.",
  "John 1:46":
    "Philip told Nathanael they had found the one Moses wrote about, Jesus of Nazareth. Nathanael's scepticism was answered with “Come and see.”",
  "John 11:50":
    "After Jesus raised Lazarus, the council feared that the Romans would act. Caiaphas proposed that one man should die, unaware that he was prophesying.",
  "John 14:8":
    "At the Last Supper, Philip asked to see the Father. Jesus replied that whoever has seen him has seen the Father.",
  "Acts 8:30":
    "On the road to Gaza, Philip ran up to an Ethiopian official reading Isaiah in his chariot. He explained the passage about Jesus, and the man was baptised.",
  "Acts 9:13":
    "In a vision, God told Ananias to go and lay hands on Saul. Ananias objected, knowing Saul's reputation, but God said Saul was his chosen instrument.",
  "Acts 10:33":
    "When Peter arrived at Cornelius' house in Caesarea, the centurion explained his vision and invited him to speak. The Holy Spirit fell on all who heard.",
};
