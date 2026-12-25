// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Serbian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "doviđenja": { en: "goodbye", parts: [["do", null, "until"], ["viđenje", null, "seeing"]], note: "Until we see each other." },
  "izvinite": { en: "excuse me", parts: [["iz", null, "out of"], ["vina", null, "guilt"], ["te", null, "(polite) you"]], note: "Take me out of guilt." },
  "molim": { en: "please", parts: [["moliti", null, "to ask, to pray"]], note: "I ask, I pray." },
  "naravno": { en: "of course", parts: [["narav", null, "nature"]], note: "Naturally." },
  "prijatno": { en: "enjoy your meal", parts: [["prijati", null, "to be pleasant"]], note: "Pleasantly!" },
  "dvanaest": { en: "twelve", parts: [["dva", null, "two"], ["na", null, "on"], ["deset", null, "ten"]], note: "Two on ten." },
  "dvadeset": { en: "twenty", parts: [["dva", null, "two"], ["deset", null, "ten"]], note: "Two tens." },
  "pedeset": { en: "fifty", parts: [["pet", null, "five"], ["deset", null, "ten"]] },
  "hiljadu": { en: "a thousand", parts: [["chilioi", null, "a thousand (Greek)"]], note: "From Greek, by way of the church and the market. A kilo is the same word." },
  "dinara": { en: "dinars", parts: [["denarius", null, "a silver coin (Latin)"]] },
  "gotovina": { en: "cash", parts: [["gotov", null, "ready"]], note: "Ready money." },
  "novca": { en: "money", parts: [["nov", null, "new"]], note: "A novac was once a newly struck coin." },
  "bankomat": { en: "a cash machine", parts: [["banka", null, "a bank"], ["automat", null, "a machine"]] },
  "jelovnik": { en: "a menu", parts: [["jelo", null, "a dish"], ["ik", null, "a thing for"]] },
  "šećera": { en: "sugar", parts: [["şeker", null, "sugar (Turkish)"]], note: "From the East, with the word: English sugar is a cousin." },
  "sladoled": { en: "ice cream", parts: [["sladak", null, "sweet"], ["led", null, "ice"]], note: "Sweet ice." },
  "povrće": { en: "vegetables", parts: [["vrt", null, "a garden"]], note: "What grows in the garden. The two words are old relatives." },
  "paradajza": { en: "tomatoes", parts: [["Paradies", null, "paradise (German)"]], note: "The apple of paradise." },
  "burek": { en: "a filled pastry", parts: [["börek", null, "a pastry (Turkish)"]] },
  "peškir": { en: "a towel", parts: [["peşkir", null, "a towel (Turkish)"]] },
  "izlaz": { en: "a way out", parts: [["iz", null, "out"], ["laz", null, "a going"]] },
  "ulaz": { en: "a way in", parts: [["u", null, "in"], ["laz", null, "a going"]] },
  "ulaznica": { en: "an entrance ticket", parts: [["ulaz", null, "an entrance"], ["ica", null, "a thing for"]] },
  "ručak": { en: "lunch", parts: [["ruka", null, "a hand"]] },
  "doručak": { en: "breakfast", parts: [["do", null, "before, up to"], ["ručak", null, "lunch"]], note: "What comes before lunch." },
  "beograd": { en: "Belgrade", parts: [["beo", null, "white"], ["grad", null, "a city"]], note: "The white city, seen from the river." },
  "tvrđava": { en: "a fortress", parts: [["tvrd", null, "hard"]] },
  "manastir": { en: "a monastery", parts: [["monastērion", null, "a place to be alone (Greek)"]] },
  "ponedeljak": { en: "Monday", parts: [["po", null, "after"], ["nedelja", null, "Sunday"]] },
  "nedelja": { en: "Sunday; a week", parts: [["ne", null, "not"], ["delo", null, "work"]], note: "The day of no work." },
  "četvrtak": { en: "Thursday", parts: [["četvrti", null, "fourth"]] },
  "sreda": { en: "Wednesday", parts: [["sredina", null, "the middle"]] },
  "petak": { en: "Friday", parts: [["peti", null, "fifth"]] },
  "popodne": { en: "in the afternoon", parts: [["po", null, "after"], ["podne", null, "noon"]] },
  "prekosutra": { en: "the day after tomorrow", parts: [["preko", null, "over"], ["sutra", null, "tomorrow"]] },
  "kišobran": { en: "an umbrella", parts: [["kiša", null, "rain"], ["braniti", null, "to defend"]], note: "It defends you from the rain. A parachute, padobran, defends you from the fall." },
  "apoteka": { en: "a pharmacy", parts: [["apothēkē", null, "a storehouse (Greek)"]] },
  "lekar": { en: "a doctor", parts: [["lek", null, "a medicine"], ["ar", null, "(a person who)"]] },
  "bolnica": { en: "a hospital", parts: [["bol", null, "pain"], ["ica", null, "a place for"]] },
  "novčanik": { en: "a wallet", parts: [["novac", null, "money"], ["ik", null, "a thing for"]] },
  "bioskop": { en: "a cinema", parts: [["bios", null, "life (Greek)"], ["skopein", null, "to look (Greek)"]], note: "Looking at life." },
  "prijatelj": { en: "a friend", parts: [["prijati", null, "to be good to someone"]], note: "The one who is good to you." },
  "pijaca": { en: "a market", parts: [["piazza", null, "a square (Italian)"]] },
  "božić": { en: "Christmas", parts: [["bog", null, "God"], ["ić", null, "little"]], note: "Little God." },
  "slava": { en: "a family saint’s day", parts: [["slaviti", null, "to celebrate, to glorify"]], note: "Glory, and a feast." },
  "najbolje": { en: "best", parts: [["naj", null, "most"], ["bolje", null, "better"]] },
  "ljubav": { en: "love", parts: [["ljubiti", null, "to kiss"]] },
  "srećan": { en: "happy, lucky", parts: [["sreća", null, "luck, happiness"]] },
  "muzej": { en: "a museum", parts: [["mouseion", null, "house of the Muses (Greek)"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "laz", en: "going", words: [["ulaz", null, "an entrance"], ["izlaz", null, "an exit"], ["ulaznica", null, "an entrance ticket"], ["dolazim", null, "I’m coming"], ["silazim", null, "I’m getting off"], ["polazi", null, "it leaves"]] },
  { root: "lek", en: "a medicine", words: [["lek", null, "a medicine"], ["lekar", null, "a doctor"], ["lekarka", null, "a doctor (a woman)"], ["lečiti", null, "to treat"]] },
  { root: "bol", en: "pain", words: [["boli", null, "it hurts"], ["bolnica", null, "a hospital"], ["bolestan", null, "ill"]] },
  { root: "rad", en: "work", words: [["radim", null, "I work, I do"], ["radnik", null, "a worker"], ["radnja", null, "a shop"], ["radni dan", null, "a working day"]] },
  { root: "vid", en: "seeing", words: [["vidimo se", null, "see you"], ["doviđenja", null, "goodbye"], ["videti", null, "to see"], ["vid", null, "eyesight"]] },
  { root: "pet", en: "five", words: [["pet", null, "five"], ["petak", null, "Friday, the fifth day"], ["petnaest", null, "fifteen"], ["pedeset", null, "fifty"], ["petsto", null, "five hundred"]] },
  { root: "-ica", en: "a woman who, a place for, little", words: [["učiteljica", null, "a teacher (a woman)"], ["prijateljica", null, "a friend (a woman)"], ["bolnica", null, "a hospital"], ["kafica", null, "a nice little coffee"]] },
  { root: "-ana, -ara", en: "a place for", words: [["kafana", null, "a tavern"], ["pivara", null, "a brewery"], ["pekara", null, "a bakery"], ["knjižara", null, "a bookshop"]] },
  { root: "from Turkish", en: "words that stayed", words: [["čarapa", null, "a sock"], ["peškir", null, "a towel"], ["jastuk", null, "a pillow"], ["kašika", null, "a spoon"], ["bubreg", null, "a kidney"], ["hajde", null, "come on"]] },
  { root: "English cousins", en: "the same old words", words: [["sestra", null, "a sister"], ["brat", null, "a brother"], ["sin", null, "a son"], ["tri", null, "three"], ["nos", null, "a nose"], ["mleko", null, "milk"], ["sneg", null, "snow"], ["voda", null, "water"]] },
  { root: "words Serbian gave the world", en: "from Serbia", words: [["vampir", null, "a vampire: from a village report of 1725"], ["paprika", null, "a little pepper"], ["slivovitz", null, "šljivovica, a plum brandy"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
