/**
 * A short note about each character in CHARACTERS, shown when a Classic or
 * Emoji game ends. Keyed by character id; test/content.test.ts checks that
 * every character has one.
 */
export const ABOUT_CHARACTERS: Record<string, string> = {
  // Old Testament
  adam: "The first man, formed from the dust and placed in the garden of Eden. After he and Eve ate from the forbidden tree, they were sent out of the garden. He was the father of Cain, Abel and Seth.",
  eve: "The first woman, made from Adam's side and called “the mother of all living”. Persuaded by the serpent, she ate the forbidden fruit and gave some to Adam.",
  noah: "A righteous man in a violent age. God told him to build an ark, and he, his family and the animals survived the flood. Afterwards God set the rainbow as a sign of his covenant.",
  abraham:
    "Called by God to leave his homeland for Canaan, with the promise that his descendants would become a great nation. He is honoured as the father of faith by Jews, Christians and Muslims.",
  sarah:
    "Abraham's wife, who laughed when told she would bear a son in old age. At ninety she gave birth to Isaac, the child of the promise.",
  isaac:
    "The long-awaited son of Abraham and Sarah, nearly offered as a sacrifice on Mount Moriah. He married Rebekah and was the father of Esau and Jacob.",
  jacob:
    "Isaac's younger son, who took his brother Esau's birthright and blessing. After wrestling with God he was renamed Israel, and his twelve sons became the tribes of Israel.",
  "joseph-son-of-jacob":
    "Jacob's favourite son, given a coat of many colours. His jealous brothers sold him into slavery, but he rose to rule Egypt and saved his family from famine.",
  moses:
    "Born a Hebrew in Egypt and raised in Pharaoh's household. God spoke to him from a burning bush, and he led Israel out of slavery, through the Red Sea and to Mount Sinai, where he received the law.",
  aaron:
    "Moses' older brother and spokesman before Pharaoh. He became Israel's first high priest, though he also made the golden calf while Moses was on the mountain.",
  miriam:
    "Sister of Moses and Aaron, who watched over baby Moses in the Nile. A prophetess, she led the women in song and dance after the crossing of the Red Sea.",
  joshua:
    "Moses' assistant and one of the two faithful spies. He succeeded Moses and led Israel across the Jordan, conquering Jericho and settling the tribes in Canaan.",
  deborah:
    "A prophetess and the only woman among Israel's judges, who held court under a palm tree. She summoned Barak to fight Sisera's army, and the victory is celebrated in the Song of Deborah.",
  gideon:
    "A timid farmer called to save Israel from the Midianites. He asked for signs with a fleece, then won with only three hundred men armed with trumpets, jars and torches.",
  samson:
    "A Nazirite judge of enormous strength, who fought the Philistines alone. Betrayed by Delilah, he lost his hair and his strength, then brought down the temple of Dagon in his death.",
  ruth: "A Moabite widow who stayed loyal to her mother-in-law Naomi and went with her to Bethlehem. She married Boaz and became the great-grandmother of King David.",
  samuel:
    "Hannah's son, dedicated to God and raised at Shiloh by the priest Eli. The last of the judges and a prophet, he anointed both Saul and David as king.",
  saul: "Israel's first king, a tall Benjamite anointed by Samuel. He disobeyed God, grew jealous of David, and died with his sons in battle on Mount Gilboa.",
  david:
    "A shepherd from Bethlehem who killed Goliath and became Israel's greatest king. He made Jerusalem his capital, wrote many of the psalms and was called a man after God's own heart.",
  goliath:
    "A giant Philistine champion from Gath who challenged Israel's army for forty days. The young David killed him with a single stone from his sling.",
  solomon:
    "David and Bathsheba's son, who asked God for wisdom and became famous for it. He built the first temple in Jerusalem, but his many foreign wives turned his heart to other gods.",
  elijah:
    "A prophet who stood against King Ahab and the worship of Baal. He called down fire on Mount Carmel and was taken up to heaven in a whirlwind.",
  elisha:
    "Elijah's successor, who asked for a double portion of his spirit. He performed many miracles, including healing Naaman and raising a Shunammite woman's son.",
  jezebel:
    "A Phoenician princess who married King Ahab and promoted Baal worship in Israel. She persecuted the prophets, plotted Naboth's death and met a violent end at Jezreel.",
  jonah:
    "A prophet who fled from God's call to preach in Nineveh. Swallowed by a great fish, he was given a second chance, and he resented the mercy God showed the city when it repented.",
  daniel:
    "A young Judean taken to Babylon, who served kings there and interpreted dreams and the writing on the wall. He kept praying to God despite a royal ban and was saved from the lions.",
  esther:
    "A Jewish orphan raised by her cousin Mordecai, who became queen of Persia. At risk of her life she went before the king and saved her people from Haman's plot.",
  nehemiah:
    "Cupbearer to the Persian king Artaxerxes, who returned to Jerusalem as governor. Despite opposition he rebuilt the city walls in fifty-two days.",
  nebuchadnezzar:
    "The king of Babylon who destroyed Jerusalem and its temple and took Judah into exile. In Daniel he is humbled by God until he acknowledges the Most High.",

  // New Testament
  jesus:
    "Born in Bethlehem and raised in Nazareth, he preached the kingdom of God, healed the sick and called disciples. Christians believe he is the Son of God, who was crucified and rose again.",
  "mary-mother-of-jesus":
    "A young woman of Nazareth, told by the angel Gabriel that she would bear the Son of God. She was present at the cross and with the disciples after the resurrection.",
  "joseph-of-nazareth":
    "A carpenter of David's line, engaged to Mary. Guided by dreams, he married her, took the family to Egypt to escape Herod and raised Jesus in Nazareth.",
  "john-the-baptist":
    "A prophet in the wilderness who called people to repent and be baptised, preparing the way for Jesus. He baptised Jesus in the Jordan and was later beheaded by Herod Antipas.",
  peter:
    "A fisherman named Simon, whom Jesus called Peter, “the rock”. He denied Jesus three times, was restored after the resurrection and became a leader of the early church.",
  andrew:
    "Peter's brother and a fisherman from Bethsaida, first a disciple of John the Baptist. He was among the first called by Jesus and brought his brother to him.",
  "john-the-apostle":
    "A son of Zebedee and fisherman, one of Jesus' closest disciples. Traditionally the “disciple whom Jesus loved”, he is linked with the Gospel of John, three letters and Revelation.",
  matthew:
    "A tax collector, also called Levi, who left his booth to follow Jesus. The first Gospel is traditionally attributed to him.",
  thomas:
    "One of the twelve, called the Twin. He doubted the resurrection until he saw Jesus, then exclaimed, “My Lord and my God!”",
  "judas-iscariot":
    "The disciple who kept the group's money bag and betrayed Jesus for thirty pieces of silver. He identified Jesus with a kiss in Gethsemane, and later took his own life.",
  "mary-magdalene":
    "A follower of Jesus from whom seven demons had gone out. She stood near the cross and was the first to see the risen Jesus at the empty tomb.",
  martha:
    "Sister of Mary and Lazarus in Bethany, busy with serving when Jesus visited. At Lazarus' death she declared her faith that Jesus was the Christ.",
  lazarus:
    "Brother of Martha and Mary in Bethany and a friend of Jesus. Four days after he died, Jesus called him out of the tomb alive.",
  zacchaeus:
    "A wealthy chief tax collector in Jericho, too short to see over the crowd. He climbed a sycamore tree, and after Jesus came to his house he gave half his goods to the poor.",
  nicodemus:
    "A Pharisee and member of the ruling council, who came to Jesus at night and heard that he must be born again. He later helped bury Jesus.",
  "pontius-pilate":
    "The Roman governor of Judea who questioned Jesus and found no fault in him. Under pressure from the crowd, he washed his hands and handed Jesus over to be crucified.",
  "herod-the-great":
    "The Roman-appointed king of Judea, famous for rebuilding the temple. Fearing a newborn “king of the Jews”, he ordered the killing of Bethlehem's infant boys.",
  paul: "Saul of Tarsus, a Pharisee who persecuted Christians until the risen Jesus met him on the road to Damascus. He became the apostle to the Gentiles and wrote many of the New Testament letters.",
  stephen:
    "One of seven men chosen to serve the early church, full of grace and power. Stoned for his preaching, he prayed for his killers and became the first Christian martyr.",
  barnabas:
    "A Levite from Cyprus whose name means “son of encouragement”. He vouched for Paul in Jerusalem and travelled with him on his first missionary journey.",
  lydia:
    "A seller of purple cloth from Thyatira, living in Philippi. She was the first recorded convert in Europe, and she opened her home to Paul and his companions.",

  // Added later: Old Testament
  cain: "Adam and Eve's firstborn, a farmer. Jealous that God accepted his brother Abel's offering, he killed him, and he was sent away to wander east of Eden.",
  lot: "Abraham's nephew, who chose to live near Sodom. Angels led him and his daughters out before the city was destroyed, but his wife looked back.",
  hagar:
    "Sarah's Egyptian servant and the mother of Abraham's son Ishmael. Twice she was in the wilderness, and twice God met her there.",
  ishmael:
    "The son of Abraham and Hagar, sent away with his mother into the wilderness. God promised to make him a great nation too.",
  rebekah:
    "Isaac's wife, found at a well by Abraham's servant. She favoured Jacob and helped him trick Isaac into giving him Esau's blessing.",
  esau: "Jacob's twin brother, a hunter who sold his birthright for a bowl of stew. He lost his father's blessing too, but years later embraced Jacob in forgiveness.",
  rachel:
    "Jacob's beloved wife, for whom he worked fourteen years. She was the mother of Joseph and Benjamin and died giving birth to Benjamin near Bethlehem.",
  caleb:
    "One of the twelve spies sent into Canaan, who with Joshua urged Israel to trust God. At eighty-five he claimed Hebron as his inheritance.",
  balaam:
    "A seer hired by the king of Moab to curse Israel. His donkey saw an angel blocking the road and spoke to him, and he ended up blessing Israel instead.",
  naomi:
    "A woman of Bethlehem who lost her husband and both sons in Moab. She returned home with her daughter-in-law Ruth and lived to hold Ruth's son, Obed.",
  boaz: "A wealthy landowner of Bethlehem who let Ruth glean in his fields. As kinsman-redeemer he married her, and they became great-grandparents of David.",
  hannah:
    "A woman who prayed for a child at Shiloh. When her son Samuel was born, she gave him back to serve God and sang a song of praise.",
  eli: "The high priest at Shiloh who raised the boy Samuel. His own sons were corrupt, and he died on hearing that the ark of the covenant had been captured.",
  jonathan:
    "King Saul's son, a brave warrior and David's closest friend. He protected David from his father and died beside Saul on Mount Gilboa.",
  bathsheba:
    "Wife of Uriah the Hittite, taken by King David, who then arranged her husband's death. She became the mother of Solomon and secured the throne for him.",
  absalom:
    "David's handsome son, who won the people's hearts and rebelled against his father. Fleeing after his defeat, he was caught by his hair in an oak tree and killed.",
  nathan:
    "A prophet at David's court who told him God's promise of a lasting dynasty. After David's sin with Bathsheba, Nathan confronted him with a parable about a poor man's lamb.",
  "queen-of-sheba":
    "A queen from a distant land who came to test Solomon with hard questions. Overwhelmed by his wisdom and wealth, she praised the God of Israel.",
  ahab: "A powerful king of Israel who married Jezebel and served Baal. He clashed with the prophet Elijah and died in battle at Ramoth Gilead.",
  naaman:
    "A commander of the army of Aram who had leprosy. At Elisha's word he washed seven times in the Jordan and was healed.",
  hezekiah:
    "A king of Judah who removed idols and trusted God when the Assyrians besieged Jerusalem. When he fell ill, God answered his prayer with fifteen more years of life.",
  isaiah:
    "A prophet in Jerusalem during the reigns of four kings of Judah. He saw God enthroned in the temple and spoke of a coming servant and Messiah.",
  jeremiah:
    "A prophet called as a young man, who warned Judah for decades before Babylon destroyed Jerusalem. Often called the weeping prophet, he also promised a new covenant.",
  ezekiel:
    "A priest taken to Babylon in the exile, where he saw visions of God's glory. His best-known vision is of a valley of dry bones coming to life.",
  ezra: "A priest and scribe who led a group of exiles back from Babylon to Jerusalem. He taught the law of Moses to the returned community and read it aloud to the people.",
  mordecai:
    "A Jew in the Persian capital Susa who raised his cousin Esther. He refused to bow to Haman, urged Esther to act and was later honoured by the king.",
  cyrus:
    "The Persian king who conquered Babylon. He allowed the exiled Jews to return home and rebuild the temple in Jerusalem.",

  // Added later: New Testament
  elizabeth:
    "A relative of Mary and the wife of the priest Zechariah. In old age she bore John the Baptist, and she greeted the pregnant Mary with a blessing.",
  "zechariah-father-of-john":
    "A priest who was told in the temple that his wife Elizabeth would have a son. He doubted, was struck mute until John was born, then sang a prophecy of praise.",
  anna: "An elderly prophetess who worshipped in the temple day and night. When Mary and Joseph presented the infant Jesus there, she gave thanks and spoke of him to all who were waiting for redemption.",
  "james-son-of-zebedee":
    "A fisherman and John's brother, one of Jesus' inner circle. He was the first of the twelve to be martyred, killed by Herod Agrippa.",
  "philip-the-apostle":
    "One of the twelve, from Bethsaida. He brought Nathanael to Jesus and asked Jesus to show them the Father.",
  nathanael:
    "A man from Cana, sceptical that anything good could come from Nazareth. Jesus called him an Israelite without deceit, and he followed him.",
  caiaphas:
    "The high priest who presided over Jesus' trial before the council. He argued that it was better for one man to die than for the nation to perish.",
  "joseph-of-arimathea":
    "A rich member of the council and a secret disciple of Jesus. He asked Pilate for Jesus' body and laid it in his own new tomb.",
  barabbas:
    "A prisoner held for rebellion and murder. When Pilate offered to release one prisoner, the crowd chose Barabbas instead of Jesus.",
  "ananias-of-damascus":
    "A disciple in Damascus sent by God to the blinded Saul. He laid hands on him, Saul's sight returned and he was baptised.",
  "philip-the-evangelist":
    "One of the seven chosen to serve the early church, who preached in Samaria. He explained Isaiah to an Ethiopian official on the road to Gaza and baptised him.",
  tabitha:
    "A disciple in Joppa, also called Dorcas, known for her good works and the clothes she made for widows. When she died, Peter prayed and she was raised to life.",
  cornelius:
    "A Roman centurion in Caesarea who feared God. Through a vision he sent for Peter, and his household became the first Gentiles to receive the Holy Spirit.",
  aquila:
    "A Jewish tentmaker from Pontus who, with his wife Priscilla, worked alongside Paul in Corinth. The couple later taught Apollos and hosted a church in their home.",
};
