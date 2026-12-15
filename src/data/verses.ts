import type { BookName } from "./books";

/** A well-known verse for Book mode. Text: World English Bible (public domain), as an exact excerpt. */
/* test/content.test.ts checks each text against the WEB fixture. */
export interface Verse {
  book: BookName;
  ref: string;
  text: string;
}

export const VERSES: Verse[] = [
  {
    book: "Genesis",
    ref: "1:1",
    text: "In the beginning, God created the heavens and the earth.",
  },
  {
    book: "Exodus",
    ref: "20:3",
    text: "You shall have no other gods before me.",
  },
  {
    book: "Leviticus",
    ref: "19:18",
    text: "You shall love your neighbor as yourself. I am Yahweh.",
  },
  {
    book: "Numbers",
    ref: "6:24",
    text: "Yahweh bless you, and keep you.",
  },
  {
    book: "Deuteronomy",
    ref: "6:4",
    text: "Hear, Israel: Yahweh is our God. Yahweh is one.",
  },
  {
    book: "Joshua",
    ref: "1:9",
    text: "Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.",
  },
  {
    book: "Job",
    ref: "19:25",
    text: "I know that my Redeemer lives. In the end, he will stand upon the earth.",
  },
  {
    book: "Psalms",
    ref: "23:1",
    text: "Yahweh is my shepherd: I shall lack nothing.",
  },
  {
    book: "Psalms",
    ref: "119:105",
    text: "Your word is a lamp to my feet, and a light for my path.",
  },
  {
    book: "Proverbs",
    ref: "3:5",
    text: "Trust in Yahweh with all your heart, and don’t lean on your own understanding.",
  },
  {
    book: "Ecclesiastes",
    ref: "3:1",
    text: "For everything there is a season, and a time for every purpose under heaven.",
  },
  {
    book: "Isaiah",
    ref: "9:6",
    text: "For to us a child is born. To us a son is given; and the government will be on his shoulders.",
  },
  {
    book: "Isaiah",
    ref: "40:31",
    text: "They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.",
  },
  {
    book: "Jeremiah",
    ref: "29:11",
    text: "For I know the thoughts that I think toward you, says Yahweh, thoughts of peace, and not of evil, to give you hope and a future.",
  },
  {
    book: "Lamentations",
    ref: "3:22–23",
    text: "His compassion doesn’t fail. They are new every morning. Great is your faithfulness.",
  },
  {
    book: "Micah",
    ref: "6:8",
    text: "What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?",
  },
  {
    book: "Habakkuk",
    ref: "2:4",
    text: "The righteous will live by his faith.",
  },
  {
    book: "Matthew",
    ref: "5:9",
    text: "Blessed are the peacemakers, for they shall be called children of God.",
  },
  {
    book: "Mark",
    ref: "16:15",
    text: "Go into all the world, and preach the Good News to the whole creation.",
  },
  {
    book: "Luke",
    ref: "2:11",
    text: "For there is born to you today, in David’s city, a Savior, who is Christ the Lord.",
  },
  {
    book: "John",
    ref: "3:16",
    text: "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.",
  },
  {
    book: "Romans",
    ref: "3:23",
    text: "For all have sinned, and fall short of the glory of God.",
  },
  {
    book: "Romans",
    ref: "8:28",
    text: "We know that all things work together for good for those who love God, to those who are called according to his purpose.",
  },
  {
    book: "1 Corinthians",
    ref: "13:4",
    text: "Love is patient and is kind; love doesn’t envy. Love doesn’t brag, is not proud.",
  },
  {
    book: "Galatians",
    ref: "5:22",
    text: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith.",
  },
  {
    book: "Ephesians",
    ref: "2:8",
    text: "For by grace you have been saved through faith, and that not of yourselves; it is the gift of God.",
  },
  {
    book: "Philippians",
    ref: "4:6",
    text: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.",
  },
  {
    book: "2 Timothy",
    ref: "3:16",
    text: "Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness.",
  },
  {
    book: "Hebrews",
    ref: "11:1",
    text: "Now faith is assurance of things hoped for, proof of things not seen.",
  },
  {
    book: "James",
    ref: "1:22",
    text: "But be doers of the word, and not only hearers, deluding your own selves.",
  },
  {
    book: "1 Peter",
    ref: "5:7",
    text: "Casting all your worries on him, because he cares for you.",
  },
  {
    book: "1 John",
    ref: "4:8",
    text: "He who doesn’t love doesn’t know God, for God is love.",
  },
  {
    book: "Revelation",
    ref: "21:4",
    text: "He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.",
  },

  // Second batch (append only: see src/data/schedule.ts)
  {
    book: "Genesis",
    ref: "1:27",
    text: "God created man in his own image.",
  },
  {
    book: "Exodus",
    ref: "14:14",
    text: "Yahweh will fight for you, and you shall be still.",
  },
  {
    book: "1 Samuel",
    ref: "16:7",
    text: "For man looks at the outward appearance, but Yahweh looks at the heart.",
  },
  {
    book: "Nehemiah",
    ref: "8:10",
    text: "The joy of Yahweh is your strength.",
  },
  {
    book: "Psalms",
    ref: "46:10",
    text: "Be still, and know that I am God.",
  },
  {
    book: "Psalms",
    ref: "51:10",
    text: "Create in me a clean heart, O God. Renew a right spirit within me.",
  },
  {
    book: "Proverbs",
    ref: "22:6",
    text: "Train up a child in the way he should go, and when he is old he will not depart from it.",
  },
  {
    book: "Isaiah",
    ref: "53:5",
    text: "But he was pierced for our transgressions. He was crushed for our iniquities.",
  },
  {
    book: "Joel",
    ref: "2:28",
    text: "I will pour out my Spirit on all flesh; and your sons and your daughters will prophesy.",
  },
  {
    book: "Amos",
    ref: "5:24",
    text: "But let justice roll on like rivers, and righteousness like a mighty stream.",
  },
  {
    book: "Zephaniah",
    ref: "3:17",
    text: "Yahweh, your God, is among you, a mighty one who will save. He will rejoice over you with joy.",
  },
  {
    book: "Matthew",
    ref: "6:33",
    text: "But seek first God’s Kingdom, and his righteousness; and all these things will be given to you as well.",
  },
  {
    book: "Matthew",
    ref: "11:28",
    text: "Come to me, all you who labor and are heavily burdened, and I will give you rest.",
  },
  {
    book: "Luke",
    ref: "6:31",
    text: "As you would like people to do to you, do exactly so to them.",
  },
  {
    book: "John",
    ref: "1:1",
    text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
  },
  {
    book: "Acts",
    ref: "1:8",
    text: "But you will receive power when the Holy Spirit has come upon you.",
  },
  {
    book: "Romans",
    ref: "12:2",
    text: "Don’t be conformed to this world, but be transformed by the renewing of your mind.",
  },
  {
    book: "2 Corinthians",
    ref: "5:17",
    text: "Therefore if anyone is in Christ, he is a new creation.",
  },
  {
    book: "2 Corinthians",
    ref: "12:9",
    text: "My grace is sufficient for you, for my power is made perfect in weakness.",
  },
  {
    book: "Colossians",
    ref: "3:23",
    text: "And whatever you do, work heartily, as for the Lord, and not for men.",
  },
  {
    book: "1 Thessalonians",
    ref: "5:17",
    text: "Pray without ceasing.",
  },
  {
    book: "Hebrews",
    ref: "13:8",
    text: "Jesus Christ is the same yesterday, today, and forever.",
  },
  {
    book: "Revelation",
    ref: "3:20",
    text: "Behold, I stand at the door and knock.",
  },
];
