/**
 * Places named in the Bible whose sites are reasonably well identified, shown
 * on the map as dots: towns, and a few landmarks where events happened. Every
 * guess in Map mode is one of these dots. Names show on the map only if the
 * player turns them on, and on their guesses once made.
 * Coordinates are approximate (the modern town, the excavated tell or the
 * traditional site).
 */
export interface Place {
  name: string;
  lat: number;
  lng: number;
}

export const PLACES: Place[] = [
  // Judea and the south
  { name: "Jerusalem", lat: 31.778, lng: 35.235 },
  { name: "Bethlehem", lat: 31.705, lng: 35.2 },
  { name: "Bethany", lat: 31.771, lng: 35.262 },
  { name: "Anathoth", lat: 31.811, lng: 35.27 },
  { name: "Gibeon", lat: 31.847, lng: 35.185 },
  { name: "Ramah", lat: 31.851, lng: 35.232 },
  { name: "Mizpah", lat: 31.886, lng: 35.215 },
  { name: "Bethel", lat: 31.927, lng: 35.239 },
  { name: "Jericho", lat: 31.871, lng: 35.444 },
  { name: "Hebron", lat: 31.525, lng: 35.11 },
  { name: "Lachish", lat: 31.565, lng: 34.849 },
  { name: "Beersheba", lat: 31.245, lng: 34.84 },
  { name: "Arad", lat: 31.281, lng: 35.126 },
  { name: "En Gedi", lat: 31.461, lng: 35.388 },
  { name: "Valley of Elah", lat: 31.695, lng: 34.96 },

  // Philistia and the coast
  { name: "Gaza", lat: 31.504, lng: 34.464 },
  { name: "Ashkelon", lat: 31.666, lng: 34.553 },
  { name: "Ashdod", lat: 31.755, lng: 34.645 },
  { name: "Gath", lat: 31.701, lng: 34.848 },
  { name: "Ekron", lat: 31.778, lng: 34.851 },
  { name: "Lydda", lat: 31.951, lng: 34.895 },
  { name: "Joppa", lat: 32.054, lng: 34.752 },
  { name: "Caesarea", lat: 32.5, lng: 34.892 },

  // Samaria and the central hills
  { name: "Shiloh", lat: 32.055, lng: 35.29 },
  { name: "Shechem", lat: 32.213, lng: 35.282 },
  { name: "Samaria", lat: 32.276, lng: 35.19 },
  { name: "Dothan", lat: 32.414, lng: 35.237 },

  // Jezreel Valley and Galilee
  { name: "Mount Carmel", lat: 32.668, lng: 35.088 },
  { name: "Megiddo", lat: 32.585, lng: 35.185 },
  { name: "Jezreel", lat: 32.557, lng: 35.33 },
  { name: "Spring of Harod", lat: 32.55, lng: 35.36 },
  { name: "Mount Gilboa", lat: 32.45, lng: 35.41 },
  { name: "Shunem", lat: 32.608, lng: 35.335 },
  { name: "Nain", lat: 32.631, lng: 35.348 },
  { name: "Beth Shean", lat: 32.504, lng: 35.503 },
  { name: "Nazareth", lat: 32.702, lng: 35.297 },
  { name: "Cana", lat: 32.746, lng: 35.339 },
  { name: "Tiberias", lat: 32.794, lng: 35.531 },
  { name: "Sea of Galilee", lat: 32.82, lng: 35.59 },
  { name: "Magdala", lat: 32.825, lng: 35.517 },
  { name: "Capernaum", lat: 32.881, lng: 35.575 },
  { name: "Chorazin", lat: 32.911, lng: 35.564 },
  { name: "Bethsaida", lat: 32.91, lng: 35.631 },
  { name: "Hazor", lat: 33.017, lng: 35.568 },
  { name: "Dan", lat: 33.249, lng: 35.652 },
  { name: "Caesarea Philippi", lat: 33.248, lng: 35.694 },

  // Phoenicia and Aram
  { name: "Tyre", lat: 33.271, lng: 35.196 },
  { name: "Zarephath", lat: 33.452, lng: 35.296 },
  { name: "Sidon", lat: 33.563, lng: 35.371 },
  { name: "Damascus", lat: 33.513, lng: 36.292 },

  // East of the Jordan
  { name: "Rabbah", lat: 31.954, lng: 35.934 },
  { name: "Heshbon", lat: 31.801, lng: 35.81 },
  { name: "Dibon", lat: 31.498, lng: 35.78 },
  { name: "Mount Nebo", lat: 31.768, lng: 35.726 },
  { name: "Kir-hareseth", lat: 31.181, lng: 35.702 },
  { name: "Bozrah", lat: 30.733, lng: 35.603 },

  // Egypt
  { name: "Alexandria", lat: 31.2, lng: 29.918 },
  { name: "Zoan", lat: 30.976, lng: 31.881 },
  { name: "Rameses", lat: 30.8, lng: 31.833 },
  { name: "On", lat: 30.129, lng: 31.308 },
  { name: "Memphis", lat: 29.845, lng: 31.25 },
  { name: "Thebes", lat: 25.699, lng: 32.639 },

  // Mesopotamia and Persia
  { name: "Haran", lat: 36.864, lng: 39.031 },
  { name: "Carchemish", lat: 36.83, lng: 38.016 },
  { name: "Nineveh", lat: 36.359, lng: 43.153 },
  { name: "Calah", lat: 36.098, lng: 43.329 },
  { name: "Babylon", lat: 32.536, lng: 44.421 },
  { name: "Erech", lat: 31.322, lng: 45.636 },
  { name: "Ur", lat: 30.962, lng: 46.103 },
  { name: "Susa", lat: 32.19, lng: 48.257 },
  { name: "Ecbatana", lat: 34.799, lng: 48.515 },

  // Syria and Cyprus
  { name: "Antioch", lat: 36.202, lng: 36.16 },
  { name: "Tarsus", lat: 36.917, lng: 34.893 },
  { name: "Salamis", lat: 35.185, lng: 33.9 },
  { name: "Paphos", lat: 34.757, lng: 32.406 },

  // Asia Minor
  { name: "Perga", lat: 36.961, lng: 30.854 },
  { name: "Attalia", lat: 36.885, lng: 30.705 },
  { name: "Antioch of Pisidia", lat: 38.306, lng: 31.189 },
  { name: "Iconium", lat: 37.871, lng: 32.485 },
  { name: "Lystra", lat: 37.58, lng: 32.45 },
  { name: "Derbe", lat: 37.35, lng: 33.36 },
  { name: "Ephesus", lat: 37.941, lng: 27.342 },
  { name: "Miletus", lat: 37.53, lng: 27.278 },
  { name: "Smyrna", lat: 38.419, lng: 27.129 },
  { name: "Pergamum", lat: 39.132, lng: 27.184 },
  { name: "Thyatira", lat: 38.92, lng: 27.84 },
  { name: "Sardis", lat: 38.488, lng: 28.04 },
  { name: "Philadelphia", lat: 38.35, lng: 28.517 },
  { name: "Laodicea", lat: 37.836, lng: 29.107 },
  { name: "Hierapolis", lat: 37.925, lng: 29.126 },
  { name: "Colossae", lat: 37.788, lng: 29.262 },
  { name: "Troas", lat: 39.757, lng: 26.159 },
  { name: "Patmos", lat: 37.31, lng: 26.55 },

  // Macedonia and Greece
  { name: "Neapolis", lat: 40.936, lng: 24.412 },
  { name: "Philippi", lat: 41.013, lng: 24.286 },
  { name: "Amphipolis", lat: 40.822, lng: 23.844 },
  { name: "Thessalonica", lat: 40.64, lng: 22.944 },
  { name: "Berea", lat: 40.523, lng: 22.203 },
  { name: "Athens", lat: 37.972, lng: 23.723 },
  { name: "Corinth", lat: 37.906, lng: 22.879 },
  { name: "Cenchreae", lat: 37.884, lng: 22.993 },

  // Italy and the voyage to Rome
  { name: "Malta", lat: 35.95, lng: 14.4 },
  { name: "Syracuse", lat: 37.075, lng: 15.287 },
  { name: "Rhegium", lat: 38.111, lng: 15.648 },
  { name: "Puteoli", lat: 40.823, lng: 14.12 },
  { name: "Rome", lat: 41.893, lng: 12.483 },
];

export function placeByName(name: string): Place | undefined {
  return PLACES.find((p) => p.name === name);
}
