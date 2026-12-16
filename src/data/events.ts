import { PLACES, placeByName } from "./places";

/**
 * An event for Map mode. Only events whose place the text names and whose
 * site is reasonably well identified. The player picks a dot on the map, and
 * the answer is the dot named by `site`.
 */
interface EventData {
  id: string;
  title: string;
  ref: string;
  /** As shown after the game, e.g. "Sychar (Jacob's well)". */
  place: string;
  /** The answer: the name of a dot in PLACES, e.g. "Shechem". */
  site: string;
}

/** An event, with the coordinates of its dot. */
export interface MapEvent extends EventData {
  lat: number;
  lng: number;
}

const DATA: EventData[] = [
  // Old Testament
  {
    id: "jacobs-dream",
    title: "Jacob dreams of a ladder to heaven",
    ref: "Genesis 28",
    place: "Bethel",
    site: "Bethel",
  },
  {
    id: "walls-of-jericho",
    title: "The walls of Jericho fall",
    ref: "Joshua 6",
    place: "Jericho",
    site: "Jericho",
  },
  {
    id: "samsons-death",
    title: "Samson pulls down the temple of Dagon",
    ref: "Judges 16",
    place: "Gaza",
    site: "Gaza",
  },
  {
    id: "ruth-and-boaz",
    title: "Ruth gleans in the field of Boaz",
    ref: "Ruth 2",
    place: "Bethlehem",
    site: "Bethlehem",
  },
  {
    id: "david-and-goliath",
    title: "David defeats Goliath",
    ref: "1 Samuel 17",
    place: "Valley of Elah",
    site: "Valley of Elah",
  },
  {
    id: "solomons-temple",
    title: "Solomon builds the temple",
    ref: "1 Kings 6",
    place: "Jerusalem",
    site: "Jerusalem",
  },
  {
    id: "mount-carmel",
    title: "Fire falls on Elijah's altar",
    ref: "1 Kings 18",
    place: "Mount Carmel",
    site: "Mount Carmel",
  },
  {
    id: "jonah-preaches",
    title: "Jonah preaches and the city repents",
    ref: "Jonah 3",
    place: "Nineveh",
    site: "Nineveh",
  },

  // Gospels
  {
    id: "birth-of-jesus",
    title: "Jesus is born",
    ref: "Luke 2",
    place: "Bethlehem",
    site: "Bethlehem",
  },
  {
    id: "water-into-wine",
    title: "Jesus turns water into wine",
    ref: "John 2",
    place: "Cana",
    site: "Cana",
  },
  {
    id: "woman-at-the-well",
    title: "Jesus meets a Samaritan woman at a well",
    ref: "John 4",
    place: "Sychar (Jacob's well)",
    site: "Shechem",
  },
  {
    id: "paralytic-through-roof",
    title: "A paralysed man is lowered through a roof",
    ref: "Mark 2",
    place: "Capernaum",
    site: "Capernaum",
  },
  {
    id: "widows-son",
    title: "Jesus raises a widow's son",
    ref: "Luke 7",
    place: "Nain",
    site: "Nain",
  },
  {
    id: "walking-on-water",
    title: "Jesus walks on the water",
    ref: "Matthew 14",
    place: "Sea of Galilee",
    site: "Sea of Galilee",
  },
  {
    id: "feeding-5000",
    title: "Jesus feeds the five thousand",
    ref: "Luke 9",
    place: "Near Bethsaida",
    site: "Bethsaida",
  },
  {
    id: "bartimaeus",
    title: "Blind Bartimaeus receives his sight",
    ref: "Mark 10",
    place: "Jericho",
    site: "Jericho",
  },
  {
    id: "zacchaeus",
    title: "Zacchaeus climbs a sycamore tree",
    ref: "Luke 19",
    place: "Jericho",
    site: "Jericho",
  },
  {
    id: "raising-of-lazarus",
    title: "Jesus raises Lazarus",
    ref: "John 11",
    place: "Bethany",
    site: "Bethany",
  },
  {
    id: "pool-of-bethesda",
    title: "A man is healed at the pool of Bethesda",
    ref: "John 5",
    place: "Jerusalem",
    site: "Jerusalem",
  },
  {
    id: "pool-of-siloam",
    title: "A man born blind washes in the pool of Siloam",
    ref: "John 9",
    place: "Jerusalem",
    site: "Jerusalem",
  },

  // Acts
  {
    id: "pentecost",
    title: "The Holy Spirit comes at Pentecost",
    ref: "Acts 2",
    place: "Jerusalem",
    site: "Jerusalem",
  },
  {
    id: "tabitha",
    title: "Peter raises Tabitha (Dorcas)",
    ref: "Acts 9",
    place: "Joppa",
    site: "Joppa",
  },
  {
    id: "road-to-damascus",
    title: "Saul is blinded by a light from heaven",
    ref: "Acts 9",
    place: "Near Damascus",
    site: "Damascus",
  },
  {
    id: "philippian-jailer",
    title: "An earthquake opens Paul and Silas's prison",
    ref: "Acts 16",
    place: "Philippi",
    site: "Philippi",
  },
  {
    id: "areopagus",
    title: "Paul speaks about the unknown god",
    ref: "Acts 17",
    place: "Athens",
    site: "Athens",
  },
  {
    id: "shipwreck",
    title: "Paul survives a shipwreck and a viper bite",
    ref: "Acts 27–28",
    place: "Malta",
    site: "Malta",
  },

  // Second batch (append only: see src/data/schedule.ts)
  {
    id: "leaving-ur",
    title: "Terah's family sets out from Ur of the Chaldees",
    ref: "Genesis 11",
    place: "Ur",
    site: "Ur",
  },
  {
    id: "cave-of-machpelah",
    title: "Abraham buys a cave to bury Sarah",
    ref: "Genesis 23",
    place: "Hebron (Machpelah)",
    site: "Hebron",
  },
  {
    id: "jacob-meets-rachel",
    title: "Jacob meets Rachel at a well",
    ref: "Genesis 29",
    place: "Haran",
    site: "Haran",
  },
  {
    id: "joseph-sold",
    title: "Joseph's brothers throw him into a pit and sell him",
    ref: "Genesis 37",
    place: "Dothan",
    site: "Dothan",
  },
  {
    id: "mount-nebo",
    title: "Moses sees the promised land and dies",
    ref: "Deuteronomy 34",
    place: "Mount Nebo",
    site: "Mount Nebo",
  },
  {
    id: "spring-of-harod",
    title: "Gideon's army is cut down to three hundred",
    ref: "Judges 7",
    place: "Spring of Harod",
    site: "Spring of Harod",
  },
  {
    id: "samuel-called",
    title: "The boy Samuel hears Yahweh call his name",
    ref: "1 Samuel 3",
    place: "Shiloh",
    site: "Shiloh",
  },
  {
    id: "en-gedi",
    title: "David spares Saul's life in a cave",
    ref: "1 Samuel 24",
    place: "En Gedi",
    site: "En Gedi",
  },
  {
    id: "mount-gilboa",
    title: "Saul and Jonathan die in battle with the Philistines",
    ref: "1 Samuel 31",
    place: "Mount Gilboa",
    site: "Mount Gilboa",
  },
  {
    id: "zarephath",
    title: "Elijah raises a widow's son",
    ref: "1 Kings 17",
    place: "Zarephath",
    site: "Zarephath",
  },
  {
    id: "writing-on-the-wall",
    title: "A hand writes on the wall at Belshazzar's feast",
    ref: "Daniel 5",
    place: "Babylon",
    site: "Babylon",
  },
  {
    id: "esther-and-the-king",
    title: "Esther risks her life to approach the king",
    ref: "Esther 5",
    place: "Susa (Shushan)",
    site: "Susa",
  },
  {
    id: "rejected-at-nazareth",
    title: "Jesus is rejected in his hometown synagogue",
    ref: "Luke 4",
    place: "Nazareth",
    site: "Nazareth",
  },
  {
    id: "peters-confession",
    title: "Peter says Jesus is the Christ",
    ref: "Matthew 16",
    place: "Caesarea Philippi",
    site: "Caesarea Philippi",
  },
  {
    id: "cornelius",
    title: "Peter visits the centurion Cornelius",
    ref: "Acts 10",
    place: "Caesarea",
    site: "Caesarea",
  },
  {
    id: "first-called-christians",
    title: "The disciples are first called Christians",
    ref: "Acts 11",
    place: "Antioch",
    site: "Antioch",
  },
  {
    id: "lystra",
    title: "Paul is stoned and left for dead",
    ref: "Acts 14",
    place: "Lystra",
    site: "Lystra",
  },
  {
    id: "thessalonica",
    title: "A mob attacks the house of Jason",
    ref: "Acts 17",
    place: "Thessalonica",
    site: "Thessalonica",
  },
  {
    id: "berea",
    title: "The Bereans examine the Scriptures daily",
    ref: "Acts 17",
    place: "Berea",
    site: "Berea",
  },
  {
    id: "corinth",
    title: "Paul works with Aquila and Priscilla as a tentmaker",
    ref: "Acts 18",
    place: "Corinth",
    site: "Corinth",
  },
  {
    id: "ephesus-riot",
    title: "Silversmiths riot over Paul's preaching",
    ref: "Acts 19",
    place: "Ephesus",
    site: "Ephesus",
  },
  {
    id: "eutychus",
    title: "Eutychus falls from a window during a long sermon",
    ref: "Acts 20",
    place: "Troas",
    site: "Troas",
  },
  {
    id: "rome",
    title: "Paul preaches under house arrest for two years",
    ref: "Acts 28",
    place: "Rome",
    site: "Rome",
  },
  {
    id: "patmos",
    title: "John receives a revelation in exile on an island",
    ref: "Revelation 1",
    place: "Patmos",
    site: "Patmos",
  },
];

export const EVENTS: MapEvent[] = DATA.map((e) => {
  const dot = placeByName(e.site) ?? PLACES[0]!;
  return { ...e, lat: dot.lat, lng: dot.lng };
});
