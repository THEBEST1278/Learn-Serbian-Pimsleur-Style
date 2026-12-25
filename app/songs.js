// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Serbian), en (meaning), gloss: [English, Serbian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "bratac",
    title: "Bratac Marko",
    titleEn: "Little brother Marko",
    artist: "Traditional tune · words for this course",
    source: yt("Frère Jacques srpski dečja pesma"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques. It is sung in many versions; this one uses words you can use again the same day. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "bratac Marko, bratac Marko", en: "little brother Marko, little brother Marko", gloss: [["little brother", "bratac"], ["Marko", "Marko"]] },
        { th: "još spavaš? još spavaš?", en: "are you still sleeping? are you still sleeping?", gloss: [["still", "još"], ["sleeping", "spavaš"]] },
        { th: "već je jutro, već je jutro", en: "it is already morning, it is already morning", gloss: [["already", "već"], ["it is", "je"], ["morning", "jutro"]] },
        { th: "bim, bam, bom! bim, bam, bom!", en: "bim, bam, bom! bim, bam, bom!", gloss: [["bim", "bim"], ["bam", "bam"], ["bom", "bom"]] },
      ] },
    ],
    words: [
      { id: "song-still-sleep", en: "are you still sleeping?", th: "Da li još spavaš?" },
      { id: "song-bell", en: "a bell", th: "Zvono." },
      { id: "song-already-morning", en: "it's already morning", th: "Već je jutro." },
    ],
  },
  {
    id: "jano",
    title: "Ajde, Jano",
    titleEn: "Come on, Jana",
    artist: "Traditional · a song and a dance from the south",
    source: yt("Ajde Jano kolo da igramo"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A kolo is a dance in a ring, everyone holding hands. The singer asks Jana to come and dance, and is ready to sell the horse and the house for it. One new word in each verse.",
    sections: [
      { name: "Dance", lines: [
        { th: "ajde, Jano, kolo da igramo", en: "come on, Jana, let’s dance a kolo", gloss: [["come on", "ajde"], ["Jana", "Jano"], ["let’s dance", "da igramo"], ["a kolo", "kolo"]] },
        { th: "ajde, Jano, ajde, dušo, kolo da igramo", en: "come on, Jana, come on, darling, let’s dance a kolo", gloss: [["come on", "ajde"], ["Jana", "Jano"], ["darling", "dušo"], ["let’s dance", "da igramo"], ["a kolo", "kolo"]] },
      ] },
      { name: "Horse and house", lines: [
        { th: "ajde, Jano, konja da prodamo", en: "come on, Jana, let’s sell the horse", gloss: [["come on", "ajde"], ["Jana", "Jano"], ["let’s sell", "da prodamo"], ["the horse", "konja"]] },
        { th: "ajde, Jano, kuću da prodamo", en: "come on, Jana, let’s sell the house", gloss: [["come on", "ajde"], ["Jana", "Jano"], ["let’s sell", "da prodamo"], ["the house", "kuću"]] },
        { th: "da prodamo, samo da igramo", en: "let’s sell it, only to dance", gloss: [["let’s sell", "da prodamo"], ["only", "samo"], ["to dance", "da igramo"]] },
      ] },
    ],
    words: [
      { id: "song-dance", en: "let's dance!", th: "Hajde da igramo!" },
      { id: "song-darling", en: "darling", th: "Dušo." },
      { id: "song-horse", en: "a horse", th: "Konj." },
      { id: "song-house", en: "a house", th: "Kuća." },
    ],
  },
  {
    id: "himna",
    title: "Bože pravde",
    titleEn: "God of justice",
    artist: "Jovan Đorđević, 1872 · Davorin Jenko",
    source: yt("Bože pravde himna Srbije"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. It began as a song in a play about a king, and it is a prayer: for justice, and for a people that has been in danger more than once.",
    sections: [
      { name: "First verse", lines: [
        { th: "Bože pravde, ti što spase", en: "God of justice, you who saved us", gloss: [["God", "Bože"], ["of justice", "pravde"], ["you", "ti"], ["who", "što"], ["saved", "spase"]] },
        { th: "od propasti dosad nas", en: "us, from ruin until now", gloss: [["from", "od"], ["ruin", "propasti"], ["until now", "dosad"], ["us", "nas"]] },
        { th: "čuj i odsad naše glase", en: "hear our voices from now on too", gloss: [["hear", "čuj"], ["our", "naše"], ["voices", "glase"], ["from now on", "odsad"]] },
        { th: "i odsad nam budi spas", en: "and from now on be our salvation", gloss: [["and", "i"], ["from now on", "odsad"], ["be", "budi"], ["our", "nam"], ["salvation", "spas"]] },
      ] },
      { name: "Refrain", lines: [
        { th: "Bože spasi, Bože hrani", en: "God save, God keep", gloss: [["God", "Bože"], ["save", "spasi"], ["keep", "hrani"]] },
        { th: "srpske zemlje, srpski rod", en: "the Serbian lands, the Serbian people", gloss: [["Serbian", "srpske"], ["lands", "zemlje"], ["people", "rod"]] },
      ] },
    ],
    words: [
      { id: "song-justice", en: "justice", th: "Pravda." },
      { id: "song-voice", en: "a voice", th: "Glas." },
      { id: "song-land", en: "a country; land", th: "Zemlja." },
      { id: "song-ours", en: "our", th: "Naša." },
    ],
  },
  {
    id: "bozic",
    title: "Božić, Božić bata",
    titleEn: "Christmas knocks",
    artist: "Traditional · children’s Christmas verses",
    source: yt("Božić Božić bata dečja pesma"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Children say and sing this at Christmas. Christmas itself comes knocking, with gold to paint the door and the whole house. An oak branch, the badnjak, burns on Christmas Eve.",
    sections: [
      { name: "Song", lines: [
        { th: "Božić, Božić bata", en: "Christmas, Christmas is knocking", gloss: [["Christmas", "Božić"], ["is knocking", "bata"]] },
        { th: "nosi kitu zlata", en: "it carries a bunch of gold", gloss: [["it carries", "nosi"], ["a bunch", "kitu"], ["of gold", "zlata"]] },
        { th: "da pozlati vrata", en: "to make the door golden", gloss: [["to make golden", "da pozlati"], ["the door", "vrata"]] },
        { th: "i sve naše i svu kuću", en: "and all that is ours and all the house", gloss: [["and", "i"], ["all", "sve"], ["ours", "naše"], ["all the", "svu"], ["house", "kuću"]] },
      ] },
    ],
    words: [
      { id: "song-gold", en: "gold", th: "Zlato." },
      { id: "song-door", en: "a door", th: "Vrata." },
      { id: "song-carry", en: "it carries; he wears", th: "Nosi." },
    ],
  },
  {
    id: "psalam",
    title: "Gospod je moj pastir",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Serbian, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Gospod je moj pastir", en: "the Lord is my shepherd", gloss: [["the Lord", "Gospod"], ["is", "je"], ["my", "moj"], ["shepherd", "pastir"]] },
        { th: "ništa mi ne nedostaje", en: "nothing is missing for me", gloss: [["nothing", "ništa"], ["is missing", "nedostaje"], ["for me", "mi"]] },
        { th: "na zelenim livadama daje mi odmor", en: "in green meadows he gives me rest", gloss: [["in", "na"], ["green", "zelenim"], ["meadows", "livadama"], ["he gives", "daje"], ["me", "mi"], ["rest", "odmor"]] },
        { th: "vodi me na tihu vodu", en: "he leads me to quiet water", gloss: [["he leads", "vodi"], ["me", "me"], ["to", "na"], ["quiet", "tihu"], ["water", "vodu"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Gospod." },
      { id: "song-shepherd", en: "a shepherd", th: "Pastir." },
      { id: "song-meadow", en: "a green meadow", th: "Zelena livada." },
      { id: "song-nothing", en: "nothing", th: "Ništa." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
