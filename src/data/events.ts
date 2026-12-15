/**
 * An event for Map mode. Only events whose place the text names and whose
 * site is reasonably well identified. Coordinates are approximate (the town
 * or traditional site), so the game accepts guesses within a radius.
 */
export interface MapEvent {
  id: string;
  title: string;
  ref: string;
  place: string;
  lat: number;
  lng: number;
}

export const EVENTS: MapEvent[] = [
  // Old Testament
  {
    id: "jacobs-dream",
    title: "Jacob dreams of a ladder to heaven",
    ref: "Genesis 28",
    place: "Bethel",
    lat: 31.927,
    lng: 35.239,
  },
  {
    id: "walls-of-jericho",
    title: "The walls of Jericho fall",
    ref: "Joshua 6",
    place: "Jericho",
    lat: 31.871,
    lng: 35.444,
  },
  {
    id: "samsons-death",
    title: "Samson pulls down the temple of Dagon",
    ref: "Judges 16",
    place: "Gaza",
    lat: 31.5,
    lng: 34.466,
  },
  {
    id: "ruth-and-boaz",
    title: "Ruth gleans in the field of Boaz",
    ref: "Ruth 2",
    place: "Bethlehem",
    lat: 31.705,
    lng: 35.2,
  },
  {
    id: "david-and-goliath",
    title: "David defeats Goliath",
    ref: "1 Samuel 17",
    place: "Valley of Elah",
    lat: 31.695,
    lng: 34.96,
  },
  {
    id: "solomons-temple",
    title: "Solomon builds the temple",
    ref: "1 Kings 6",
    place: "Jerusalem",
    lat: 31.778,
    lng: 35.235,
  },
  {
    id: "mount-carmel",
    title: "Fire falls on Elijah's altar",
    ref: "1 Kings 18",
    place: "Mount Carmel",
    lat: 32.668,
    lng: 35.088,
  },
  {
    id: "jonah-preaches",
    title: "Jonah preaches and the city repents",
    ref: "Jonah 3",
    place: "Nineveh",
    lat: 36.359,
    lng: 43.153,
  },

  // Gospels
  {
    id: "birth-of-jesus",
    title: "Jesus is born",
    ref: "Luke 2",
    place: "Bethlehem",
    lat: 31.705,
    lng: 35.2,
  },
  {
    id: "water-into-wine",
    title: "Jesus turns water into wine",
    ref: "John 2",
    place: "Cana",
    lat: 32.746,
    lng: 35.339,
  },
  {
    id: "woman-at-the-well",
    title: "Jesus meets a Samaritan woman at a well",
    ref: "John 4",
    place: "Sychar (Jacob's well)",
    lat: 32.21,
    lng: 35.285,
  },
  {
    id: "paralytic-through-roof",
    title: "A paralysed man is lowered through a roof",
    ref: "Mark 2",
    place: "Capernaum",
    lat: 32.881,
    lng: 35.575,
  },
  {
    id: "widows-son",
    title: "Jesus raises a widow's son",
    ref: "Luke 7",
    place: "Nain",
    lat: 32.631,
    lng: 35.348,
  },
  {
    id: "walking-on-water",
    title: "Jesus walks on the water",
    ref: "Matthew 14",
    place: "Sea of Galilee",
    lat: 32.82,
    lng: 35.59,
  },
  {
    id: "feeding-5000",
    title: "Jesus feeds the five thousand",
    ref: "Luke 9",
    place: "Near Bethsaida",
    lat: 32.91,
    lng: 35.631,
  },
  {
    id: "bartimaeus",
    title: "Blind Bartimaeus receives his sight",
    ref: "Mark 10",
    place: "Jericho",
    lat: 31.857,
    lng: 35.444,
  },
  {
    id: "zacchaeus",
    title: "Zacchaeus climbs a sycomore tree",
    ref: "Luke 19",
    place: "Jericho",
    lat: 31.857,
    lng: 35.444,
  },
  {
    id: "raising-of-lazarus",
    title: "Jesus raises Lazarus",
    ref: "John 11",
    place: "Bethany",
    lat: 31.771,
    lng: 35.262,
  },
  {
    id: "pool-of-bethesda",
    title: "A man is healed at the pool of Bethesda",
    ref: "John 5",
    place: "Jerusalem",
    lat: 31.781,
    lng: 35.236,
  },
  {
    id: "pool-of-siloam",
    title: "A man born blind washes in the pool of Siloam",
    ref: "John 9",
    place: "Jerusalem",
    lat: 31.77,
    lng: 35.235,
  },

  // Acts
  {
    id: "pentecost",
    title: "The Holy Ghost comes at Pentecost",
    ref: "Acts 2",
    place: "Jerusalem",
    lat: 31.778,
    lng: 35.235,
  },
  {
    id: "tabitha",
    title: "Peter raises Tabitha (Dorcas)",
    ref: "Acts 9",
    place: "Joppa",
    lat: 32.054,
    lng: 34.752,
  },
  {
    id: "road-to-damascus",
    title: "Saul is blinded by a light from heaven",
    ref: "Acts 9",
    place: "Near Damascus",
    lat: 33.513,
    lng: 36.292,
  },
  {
    id: "philippian-jailer",
    title: "An earthquake opens Paul and Silas's prison",
    ref: "Acts 16",
    place: "Philippi",
    lat: 41.013,
    lng: 24.286,
  },
  {
    id: "areopagus",
    title: "Paul speaks about the unknown god",
    ref: "Acts 17",
    place: "Athens",
    lat: 37.972,
    lng: 23.723,
  },
  {
    id: "shipwreck",
    title: "Paul survives a shipwreck and a viper bite",
    ref: "Acts 27–28",
    place: "Malta (Melita)",
    lat: 35.95,
    lng: 14.4,
  },
];
