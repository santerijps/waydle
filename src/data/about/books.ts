import type { BookName } from "../books";

/**
 * A short note about each book of the Bible, shown when a Book game ends.
 * Typed by BookName, so a missing book is a type error.
 */
export const ABOUT_BOOKS: Record<BookName, string> = {
  // Law
  Genesis:
    "The book of beginnings: creation, the fall, the flood and Babel, then the stories of Abraham, Isaac, Jacob and Joseph. It ends with Jacob's family settled in Egypt.",
  Exodus:
    "Israel is enslaved in Egypt until God sends Moses, strikes Egypt with plagues and brings the people out through the Red Sea. At Sinai they receive the law and build the tabernacle.",
  Leviticus:
    "Laws for Israel's worship and life given at Sinai: sacrifices, the priesthood, clean and unclean, the Day of Atonement and the festivals. Its theme is “be holy, for I am holy.”",
  Numbers:
    "Named after the two censuses of Israel. It follows the people from Sinai through forty years in the wilderness, including the twelve spies, rebellions and Balaam, to the edge of Canaan.",
  Deuteronomy:
    "Moses' farewell speeches on the plains of Moab, restating the law for a new generation about to enter the land. It contains the Shema and ends with the death of Moses.",

  // History
  Joshua:
    "Joshua leads Israel across the Jordan, takes Jericho and conquers much of Canaan. The land is divided among the tribes, and Joshua calls the people to choose to serve God.",
  Judges:
    "After Joshua, Israel falls into a repeating cycle of turning from God, oppression and rescue by leaders called judges, such as Deborah, Gideon and Samson. Everyone did what was right in his own eyes.",
  Ruth: "A short story set in the time of the judges. Ruth, a Moabite widow, stays loyal to her mother-in-law Naomi and marries Boaz, becoming the great-grandmother of King David.",
  "1 Samuel":
    "Israel moves from judges to kings. It tells of Samuel's birth and calling, the reign of Saul, and the rise of David from shepherd boy and giant-slayer to king-in-waiting.",
  "2 Samuel":
    "The reign of King David: Jerusalem as capital, God's promise of an everlasting dynasty, then his sin with Bathsheba and the family troubles that followed, including Absalom's revolt.",
  "1 Kings":
    "Solomon's wise and splendid reign and the building of the temple, then the kingdom's split into Israel and Judah. The second half features Elijah's struggle against Ahab and Jezebel.",
  "2 Kings":
    "The ministry of Elisha and the history of the divided kingdom, until Assyria destroys Israel and Babylon destroys Jerusalem and takes Judah into exile.",
  "1 Chronicles":
    "Opens with genealogies from Adam onwards, then retells David's reign, focusing on the ark, the temple preparations and the worship of God.",
  "2 Chronicles":
    "Retells the history from Solomon to the exile, focusing on Judah, the temple and its faithful kings. It ends with Cyrus's decree allowing the Jews to return.",
  Ezra: "The first exiles return from Babylon under Persian rule and rebuild the temple. Later the priest and scribe Ezra arrives to teach the law and lead the people in repentance.",
  Nehemiah:
    "Nehemiah, cupbearer to the Persian king, returns to Jerusalem and leads the rebuilding of its walls despite opposition, then works with Ezra to renew the people's covenant with God.",
  Esther:
    "Set in the Persian court. Queen Esther and her cousin Mordecai foil Haman's plot to destroy the Jews, the origin of the feast of Purim. God is never named, yet his care runs through it.",

  // Wisdom and poetry
  Job: "A righteous man loses his wealth, his children and his health. Long poetic debates with his friends about suffering and justice end when God answers him from the whirlwind.",
  Psalms:
    "Israel's book of songs and prayers, 150 in all, many attributed to David. They range from praise and thanksgiving to lament, confession and longing for God.",
  Proverbs:
    "A collection of wise sayings, much of it attributed to Solomon, on work, speech, money, friendship and family. Its motto is that the fear of the Lord is the beginning of knowledge.",
  Ecclesiastes:
    "The reflections of “the Teacher” on the meaning of life, where everything under the sun seems “vanity”. He concludes: fear God and keep his commandments.",
  "Song of Songs":
    "A collection of love poems between a bride and her beloved, associated with Solomon. It has long also been read as a picture of God's love for his people.",

  // Prophets
  Isaiah:
    "A prophet in Jerusalem in the eighth century BC. He warns of judgment, but also gives great promises of comfort, a coming king and a suffering servant, and new heavens and a new earth.",
  Jeremiah:
    "The prophet warns Judah for forty years before and during Babylon's conquest, and suffers rejection and imprisonment. He also promises a new covenant written on the heart.",
  Lamentations:
    "Five poems of grief over the destruction of Jerusalem by Babylon, traditionally attributed to Jeremiah. At its centre is hope: God's mercies are new every morning.",
  Ezekiel:
    "A priest among the exiles in Babylon sees visions of God's glory and acts out strange signs. He foretells Jerusalem's fall, then its restoration, including the valley of dry bones.",
  Daniel:
    "Stories of Daniel and his friends staying faithful in the court of Babylon, including the fiery furnace and the lions' den, followed by visions of kingdoms rising and falling.",
  Hosea:
    "God tells Hosea to marry an unfaithful wife, a living picture of Israel's unfaithfulness to God. Yet God's love will not let his people go.",
  Joel: "A plague of locusts becomes a warning of the day of the Lord. God promises to pour out his Spirit on all people, a promise Peter quotes at Pentecost.",
  Amos: "A shepherd from Tekoa sent to prosperous northern Israel. He condemns injustice and empty worship and calls for justice to roll down like waters.",
  Obadiah:
    "The shortest book of the Old Testament, a single chapter. It pronounces judgment on Edom for gloating over Jerusalem's fall.",
  Jonah:
    "The prophet runs from God's call to warn Nineveh, is swallowed by a great fish, and finally preaches. When the city repents, Jonah is angry at God's mercy.",
  Micah:
    "Warns Israel and Judah of judgment for injustice and predicts that a ruler will come from Bethlehem. It sums up what God requires: to do justice, love mercy and walk humbly.",
  Nahum:
    "A prophecy of the fall of Nineveh, the capital of the cruel Assyrian empire, about a century after Jonah's visit. It shows God as slow to anger but just.",
  Habakkuk:
    "The prophet asks God why evil goes unpunished, and why he would use the Babylonians to punish Judah. He learns that the righteous will live by faith.",
  Zephaniah:
    "Warns of the coming day of the Lord against Judah and the nations, then ends with God rejoicing over his restored people with singing.",
  Haggai:
    "Spoken to the returned exiles in 520 BC. Haggai urges them to stop neglecting God's house while living in their own panelled houses, and to finish rebuilding the temple.",
  Zechariah:
    "A prophet of the return who encouraged the temple's rebuilding through eight night visions. Later chapters foresee a humble king riding into Jerusalem on a donkey.",
  Malachi:
    "The last book of the Old Testament. It challenges careless priests and people, and promises that God will send his messenger, Elijah, before the great day of the Lord.",

  // Gospels and Acts
  Matthew:
    "A Gospel written with Jewish readers in mind, showing Jesus as the promised Messiah and King. It includes the Sermon on the Mount and ends with the Great Commission.",
  Mark: "The shortest and probably earliest Gospel, fast-paced and full of action. It shows Jesus as the Son of God who came to serve and to give his life as a ransom.",
  Luke: "A careful, orderly account by a companion of Paul. It has a special concern for the poor, women and outsiders, with parables like the good Samaritan and the prodigal son.",
  John: "The fourth Gospel, written so that readers may believe that Jesus is the Christ. It is built around seven signs and Jesus' “I am” sayings, and begins, “In the beginning was the Word.”",
  Acts: "Luke's sequel to his Gospel, telling how the church spread from Jerusalem to Rome after the Holy Spirit came at Pentecost. It follows Peter, then Paul's missionary journeys.",

  // Paul's letters
  Romans:
    "Paul's fullest explanation of the gospel, written to the church in Rome before he had visited it: all have sinned, and all are made right with God by grace through faith.",
  "1 Corinthians":
    "Paul writes to a gifted but divided church in Corinth about quarrels, morality, worship and the resurrection. It contains the famous chapter on love.",
  "2 Corinthians":
    "A deeply personal letter in which Paul defends his ministry against critics. He writes of strength in weakness, comfort in suffering and the new creation in Christ.",
  Galatians:
    "A forceful letter against those who said Gentile Christians must keep the law of Moses. Paul insists we are made right by faith in Christ and describes the fruit of the Spirit.",
  Ephesians:
    "Written from prison, it celebrates God's plan to unite all things in Christ and to bring Jews and Gentiles together in one church. It ends with the armour of God.",
  Philippians:
    "A warm thank-you letter, written from prison to Paul's friends in Philippi. Its theme is joy, and it contains a hymn about Christ humbling himself.",
  Colossians:
    "Written from prison to a church Paul had never visited, to counter false teaching. It proclaims Christ as supreme over all creation and enough for everything.",
  "1 Thessalonians":
    "Probably Paul's earliest letter, to a young church in Thessalonica that was facing persecution. He encourages them and teaches about the Lord's return.",
  "2 Thessalonians":
    "A short follow-up letter correcting the idea that the day of the Lord had already come, and telling idle believers to work for their living.",
  "1 Timothy":
    "Paul's letter to his young co-worker Timothy, leading the church in Ephesus. It gives guidance on false teaching, prayer, church leaders and money.",
  "2 Timothy":
    "Probably Paul's last letter, written in prison as he faced death. He urges Timothy to stay faithful, and says, “I have fought the good fight.”",
  Titus:
    "Paul's instructions to Titus, organising the churches on Crete. It stresses appointing good leaders and living lives that fit sound teaching.",
  Philemon:
    "A short personal letter asking Philemon to welcome back Onesimus, his runaway slave who had become a Christian, as a brother in Christ.",

  // Other letters and Revelation
  Hebrews:
    "Written to Jewish Christians tempted to turn back. It shows Jesus as greater than the angels, Moses and the priesthood, and lists the heroes of faith in chapter 11. Its author is unknown.",
  James:
    "A practical letter, traditionally by James the brother of Jesus. It teaches that faith without works is dead, and warns about the power of the tongue.",
  "1 Peter":
    "Written to scattered believers suffering for their faith. Peter encourages them with their living hope and calls them a chosen people and a royal priesthood.",
  "2 Peter":
    "A warning against false teachers and scoffers who doubt Christ's return. With the Lord a day is like a thousand years, and he is patient, wanting all to repent.",
  "1 John":
    "A letter on love, light and truth, written to reassure believers. It declares that God is love, and that whoever loves God must love their brother too.",
  "2 John":
    "A very short letter to “the chosen lady and her children”, urging them to walk in love and not to welcome deceivers.",
  "3 John":
    "A short personal letter to Gaius, praising his hospitality to travelling teachers and warning about Diotrephes, who loved to be first.",
  Jude: "A short, urgent letter by Jude, brother of James, urging believers to contend for the faith against ungodly people who had crept in.",
  Revelation:
    "John's visions on Patmos, written to seven churches in Asia. Full of symbols, it shows the Lamb's victory over evil and ends with a new heaven and a new earth.",
};
