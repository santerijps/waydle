/**
 * A short note about each place in EVENTS and what happened there, shown
 * when a Map game ends. Keyed by event id; test/content.test.ts checks that
 * every event has one.
 */
export const ABOUT_EVENTS: Record<string, string> = {
  // Old Testament
  "jacobs-dream":
    "Fleeing from Esau, Jacob slept here with a stone for a pillow and dreamed of a stairway to heaven. He named the place Bethel, “house of God”. It lies in the hills north of Jerusalem.",
  "walls-of-jericho":
    "One of the oldest cities in the world, in an oasis near the Jordan, north of the Dead Sea. Israel marched around it for seven days, and at the trumpet blast the walls fell.",
  "samsons-death":
    "Gaza was one of the five great Philistine cities, on the coastal road to Egypt. Here the blinded Samson pushed apart the pillars of Dagon's temple, killing more in his death than in his life.",
  "ruth-and-boaz":
    "A small town in the hills of Judah whose name means “house of bread”. Ruth gleaned barley in Boaz's fields here, and it later became the home town of David and the birthplace of Jesus.",
  "david-and-goliath":
    "A broad valley in the lowlands west of Bethlehem, on the border between Israel and the Philistines. The two armies faced each other across it until David brought down Goliath.",
  "solomons-temple":
    "Solomon built the first temple on Mount Moriah in Jerusalem, the city his father David had made the capital. It stood for nearly four centuries until Babylon destroyed it.",
  "mount-carmel":
    "A mountain ridge reaching the Mediterranean near modern Haifa. Here Elijah challenged the prophets of Baal, and fire from heaven consumed his soaked sacrifice.",
  "jonah-preaches":
    "Nineveh, on the Tigris in modern-day Iraq, was a capital of the Assyrian empire, Israel's feared enemy. Jonah's short warning led the whole city, from the king down, to repent in sackcloth.",
  "leaving-ur":
    "Ur was a great Sumerian city near the Euphrates in southern Mesopotamia. Terah left it with Abram, Sarai and Lot, heading for Canaan, and the family settled for a time in Haran.",
  "cave-of-machpelah":
    "When Sarah died at Hebron, Abraham bought the cave of Machpelah from Ephron the Hittite. It became the family tomb for Abraham, Isaac, Jacob and their wives.",
  "jacob-meets-rachel":
    "Haran, in northern Mesopotamia, was where Abraham's relatives lived. Jacob rolled the stone off a well to water Rachel's flock, then served her father Laban for twenty years.",
  "joseph-sold":
    "Dothan lay on a trade route north of Shechem. Joseph found his brothers pasturing the flocks here, and they threw him into a dry pit and sold him to traders bound for Egypt.",
  "mount-nebo":
    "A mountain in Moab, east of the Jordan, overlooking Jericho and the Dead Sea. From its summit Moses saw the promised land he would not enter, and he died there.",
  "spring-of-harod":
    "A spring at the foot of Mount Gilboa, by the Jezreel Valley. Gideon's men drank here, and God kept only the three hundred who lapped the water, to defeat the Midianites.",
  "samuel-called":
    "Shiloh, in the hill country of Ephraim, was Israel's religious centre in the time of the judges, where the tabernacle and the ark stood. Here the boy Samuel heard God call him.",
  "en-gedi":
    "An oasis with springs and waterfalls on the western shore of the Dead Sea, with caves in the cliffs around it. David hid here and secretly cut off a corner of Saul's robe instead of killing him.",
  "mount-gilboa":
    "A ridge at the eastern end of the Jezreel Valley. The Philistines defeated Israel here, and Saul and three of his sons, Jonathan among them, were killed.",
  zarephath:
    "A Phoenician town on the coast between Tyre and Sidon, outside Israel. During a drought, Elijah stayed with a widow whose flour and oil never ran out, and he raised her son.",
  "writing-on-the-wall":
    "Babylon, on the Euphrates south of modern Baghdad, was the capital of the empire that exiled Judah. On the night of Belshazzar's feast a hand wrote on the wall, and the city fell to the Persians.",
  "esther-and-the-king":
    "Susa was a royal capital of the Persian empire, in what is now south-western Iran. Here Esther risked approaching King Xerxes uninvited, and he held out his golden sceptre to her.",

  // New Testament
  "birth-of-jesus":
    "David's home town, five miles south of Jerusalem. A census brought Mary and Joseph here, where Jesus was born and laid in a manger, as the prophet Micah had foretold.",
  "water-into-wine":
    "A village in the hills of Galilee, near Nazareth and home of the disciple Nathanael. At a wedding here Jesus turned water into wine, the first of his signs in John's Gospel.",
  "woman-at-the-well":
    "Jacob's well lies near Sychar in Samaria, below Mount Gerizim. Jesus asked a Samaritan woman for a drink here, crossing old divides, and many in her town came to believe in him.",
  "paralytic-through-roof":
    "A fishing town on the north shore of the Sea of Galilee and the base of Jesus' ministry. Here four friends dug through a roof to lower a paralysed man to Jesus.",
  "widows-son":
    "A small village in Galilee, south-east of Nazareth. Jesus met a funeral procession leaving the town gate, touched the bier and raised a widow's only son.",
  "walking-on-water":
    "A freshwater lake in northern Israel, about 13 miles long, known for sudden storms. After feeding the five thousand, Jesus came to his disciples walking on the water at night.",
  "feeding-5000":
    "Bethsaida, home of Peter, Andrew and Philip, stood where the Jordan enters the Sea of Galilee. In a remote place nearby, Jesus fed a crowd of five thousand men with five loaves and two fish.",
  bartimaeus:
    "As Jesus left Jericho on his last journey to Jerusalem, a blind beggar named Bartimaeus shouted to him from the roadside. Jesus healed him, and he followed him along the road.",
  zacchaeus:
    "Jericho was a wealthy city on the road up to Jerusalem, and a natural place for a chief tax collector. Zacchaeus climbed a sycamore fig tree here to see Jesus pass.",
  "raising-of-lazarus":
    "A village on the Mount of Olives, about two miles from Jerusalem. Jesus often stayed here with Mary, Martha and Lazarus, and here he raised Lazarus after four days in the tomb.",
  "pool-of-bethesda":
    "A pool with five porches near the Sheep Gate in Jerusalem, where the sick waited for the water to stir. Jesus healed a man who had been ill for thirty-eight years.",
  "pool-of-siloam":
    "A pool at the southern end of Jerusalem, fed by Hezekiah's tunnel. Jesus put mud on a blind man's eyes and sent him to wash here, and he came back seeing.",
  pentecost:
    "Fifty days after Passover, Jews from many nations were in Jerusalem for the festival. The Holy Spirit came on the disciples, they spoke in other languages, and three thousand were baptised.",
  tabitha:
    "Joppa, modern Jaffa, was an ancient port on the coast near today's Tel Aviv. Here Peter raised Tabitha, and here he later saw the vision that sent him to Cornelius.",
  "road-to-damascus":
    "Damascus, the ancient capital of Aram in Syria, had a large Jewish community. Saul was on his way to arrest Christians there when a light from heaven blinded him.",
  "philippian-jailer":
    "A Roman colony in Macedonia, named after Philip II, father of Alexander the Great. Paul and Silas were beaten and jailed here, and after the earthquake the jailer and his household believed.",
  areopagus:
    "The Areopagus, a rocky hill below the Acropolis, gave its name to the council that met there. Paul told the Athenian philosophers about the “unknown god” they already worshipped.",
  shipwreck:
    "Sailing to Rome as a prisoner, Paul's ship was wrecked on Malta after two weeks adrift in a storm. All 276 people on board survived, and a viper's bite did him no harm.",
  "rejected-at-nazareth":
    "The small Galilean village where Jesus grew up. When he read from Isaiah in its synagogue and claimed it was fulfilled, the townspeople tried to throw him off a cliff.",
  "peters-confession":
    "A city at the foot of Mount Hermon, by one of the springs of the Jordan, built by Herod's son Philip. Here Peter declared that Jesus was the Christ.",
  cornelius:
    "Herod the Great's port on the Mediterranean and the seat of the Roman governors. Peter preached to the centurion Cornelius here, and the first Gentiles received the Holy Spirit.",
  "first-called-christians":
    "Antioch in Syria, on the Orontes, was the third city of the Roman Empire. Barnabas and Saul taught a mixed church here, and it became the base for Paul's missionary journeys.",
  lystra:
    "A Roman colony in the highlands of Asia Minor, now in Turkey. The crowd first hailed Paul and Barnabas as gods, then stoned Paul and dragged him outside the city, thinking he was dead.",
  thessalonica:
    "The capital of the Roman province of Macedonia, on the Via Egnatia. When Paul's preaching won converts, a mob attacked the house of his host Jason.",
  berea:
    "A town in Macedonia, west of Thessalonica. Its Jews received Paul's message eagerly and examined the Scriptures every day to see if it was true.",
  corinth:
    "A rich port city on the isthmus joining mainland Greece to the Peloponnese. Paul stayed here eighteen months, working at tentmaking with Aquila and Priscilla.",
  "ephesus-riot":
    "A great port in Asia Minor, home of the temple of Artemis, one of the wonders of the world. Silversmiths who made shrines to Artemis started a riot in the theatre over Paul's preaching.",
  eutychus:
    "A port on the coast of Asia Minor, near ancient Troy. During Paul's long talk, a young man named Eutychus fell asleep, fell from a third-storey window and was raised by Paul.",
  rome: "The capital of the empire. Paul arrived as a prisoner awaiting trial before Caesar, and for two years he lived in rented lodgings, welcoming visitors and preaching freely.",
  patmos:
    "A small, rocky island in the Aegean Sea, off the coast of Asia Minor. John was exiled here for the word of God and received the visions recorded in Revelation.",
};
