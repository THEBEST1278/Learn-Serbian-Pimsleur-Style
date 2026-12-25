// The language this app teaches: Serbian. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling, Latin or Cyrillic: Serbian is written as it is said, one
// letter for one sound. The strong syllable is in capitals: izvinite iz-VEE-nee-teh, dobar dan DO-bar dan.
//   a a, e e (eh at the end), i ee, o o, u oo; r between consonants is a syllable, er;
//   c is ts, č and ć ch, š sh, ž zh, đ and dž j, lj ly, nj ny, j y.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest (short foreign words and names).
  const SAID = { sim: 'seem', keš: 'kesh', 'vaj-faj': 'VIGH-figh' };
  // The strong syllable. In a word of two syllables it is the first. For longer words there is no rule, only
  // that it is never the last, so they are listed here with the strong vowel as a capital.
  const STRESS = {};
  for (const w of "dovIđenja izvInite izvIni razUmem govOrite govOrim englEski spOrije nAravno jedAnaest dvAnaest trInaest petnAest čEtiri dvAdeset trIdeset četrdEset pedEset hIljadu hIljade kolIko gOdina gOdine Imate telefOna telEfon jEftino dInara plAtim kArticom kArtica kArticu gOtovina dObijem bankOmat promEnim vremEna zAjedno odAkle Idete jElovnik preporUčujete šEćera žIveli Ukusno Ukusna prIjatno ćevApi vegetarijAnac vegetarIjanka pIletina pIletinu slAdoled alErgičan alErgična orAhe kIlogram paradAjza trEšanja mOžete pokAžete prObam otvOreno zatvOreno zatvOrena Uzeću prevIše autObuska autObus autObusom autObusa stAnica stAnice dalEko pokAžite izgUbio izgUbila tvrđAva tvrđAve adrEsu stAnite pOlazi sIlazim slObodno slObodan slObodna slObodnu izvOlite stIgao tUrista turIstkinja pOslovno Ostajem Ostajete nEdelje nEdelja nEdelju nEdeljom odsEsti odsEšću hotElu hotEla rezervAciju dOručak Uključen lOzinka AmErika AmErike AmerikAnac AmerIkanka lOndonu Učitelj učitEljica stUdentkinja srpkInja beOgrad bEograda bEogradu bAvite žIvite Oženjen Udata pOrodica pOrodici pOrodicom stAriji prIjatelj prijatEljica rOditelji mUziku mUzika fIlmove Idemo hOćemo bIoskop idEja plIvati odmOrim Umem prekosUtra ponEdeljak Utorak četvRtak sUbota sUbotu slEdeće slEdeći Ujutru Uveče popOdne trenUtak kAsnije kIšobran kOšava dOlazi dOlazim olUja pAdati Umoran Umorna dOsadno zAbrinut zAbrinuta desIlo nedOstaješ nedOstaje nedOstajete apotEka tEmperaturu prEhlađen prEhlađena prOmaja Upomoć zOvite osEćate ozdrAvi razgOvaram marIjom marIja pozOvi pozvAću poslAću zvAću glAsnije pOgrešan pOruku bAterija pIjaca pIjaci Ulaznice Ulaznicu Ulaznica bOlnica bOlnici mAnastir slIkate slIkamo slIkati blagOslovio vErujem vEruješ bIblija bIbliju vaIstinu voskrEse Ozbiljno Odlično Odličan Odlična nemogUće čestItam Izujem kUhinji kafAnu kafAna kUvati Osećaj probUdi pomOgnem pOmoći Ugasi polIcija polIciju Ostavite pomOgnete novčAnik pOžuri mIslite svIdelo svIdeo rAdije Istina sIguran sIgurna sIgurno rAdite sAstanak šEfica kancelArija kancelAriji pOčinjem završAvam kompjUter račUnar prelEpo crvEno crvEnu zelEno zelEnu zelEna zelEnim vEoma vIdeo vIdela vIdeti rAdio rAdila glEdao glEdala zabOravio zabOravila spAvao spAvala učIću bIću plAnovi obećAvam obećAvaš padAće nAđemo ovOga nAjbolje jeftInije jeftIniji omIljeni drugAčije prevElik prevEliko vElika Imao Imala Upoznao Upoznala Ispričaj žIvota odjEdnom planIna planInu lIvada lIvadama jAbuka krompIra Imamo Idite Uzmite odmOrite odmOri smEmo brInite napIšite vOlite Izgleda mIrniji pOčela prodAvnica Umeš tramvAja pOšalji mOlimo cElo pomOzite pAdala spAvaju čekAćemo pAprika nedOstaju mOliti papUče prOdamo prodAti Igramo pozlAti pozlAta domAća račUnati slAviti prOpasti drugArica splAvovi grAditi nIkola jElena petrOvić srbIja sRbije sRbiju sRbiji kalemEgdan studEnica kAfica pUtovati kUćica nAjjeftiniji mlEkara pekAra knjIžara pivAra šljIvovica jAstuk kAšika čArapa vAmpir".split(' ')) STRESS[lower(w)] = w;

  const VOW = { a: 'a', e: 'e', i: 'ee', o: 'o', u: 'oo', 'ö': 'er' };
  const CONS = { c: 'ts', 'č': 'ch', 'ć': 'ch', 'š': 'sh', 'ž': 'zh', 'đ': 'j', 'dž': 'j', lj: 'ly', nj: 'ny', j: 'y', w: 'v', q: 'k', x: 'ks', 'ş': 'sh' };
  const isV = c => c in VOW;

  // The sounds of a word: lj, nj and dž are one letter each.
  function tokens(w) {
    const t = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2);
      if (['lj', 'nj', 'dž'].includes(two) && !(two === 'nj' && /^(in|kon)j[eu]kc/.test(w))) { t.push(two); i += 2; continue; }
      t.push(w[i]); i++;
    }
    return t;
  }
  // A syllable is made by a vowel, or by an r between consonants: cr-kva.
  const nucleus = (t, i) => isV(t[i]) || (t[i] === 'r' && (i === 0 || !isV(t[i - 1])) && (i === t.length - 1 || !isV(t[i + 1])) && t.length > 1);
  function split(w) {
    const t = tokens(w), at = t.map((x, i) => (nucleus(t, i) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return { g: [t], at };
    const cut = at.slice(1).map((v, k) => {
      let c = v - 1 > at[k] ? v - 1 : v;
      if (c === v - 1 && c - 1 > at[k] && ['r', 'l', 'j', 'v', 'lj', 'nj'].includes(t[c]) && /^([bpdtkgcfszšžčćh])$/.test(t[c - 1])) c--;   // do-bro, sve-tlo
      if (c - 1 > at[k] && ['s', 'š'].includes(t[c - 1]) && /^[ptk]$/.test(t[c]) && c >= v - 2) c--;                                       // go-spo-din, se-stra
      return c;
    });
    return { g: [0, ...cut].map((c, i) => t.slice(c, cut[i])), at };
  }
  function spell(t) {
    let r = '';
    t.forEach((x, i) => {
      if (isV(x)) r += t[i + 1] === 'j' && x === 'a' ? 'igh' : t[i + 1] === 'j' && x === 'e' ? 'ay' : t[i + 1] === 'j' && x === 'o' ? 'oy' : x === 'e' && i === t.length - 1 ? 'eh' : VOW[x];
      else if (x === 'j' && ['a', 'e', 'o', 'i'].includes(t[i - 1])) r += '';
      else if (x === 'r' && !isV(t[i - 1]) && !isV(t[i + 1])) r += 'er';
      else if (x === 'lj' && !isV(t[i + 1])) r += 'l\u02b8';
      else if (x === 'nj' && !isV(t[i + 1])) r += 'n\u02b8';
      else r += CONS[x] || x;
    });
    return r;
  }
  // Cyrillic, letter by letter, into the Latin alphabet: the two say exactly the same.
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š' };
  const latin = s => [...String(s)].map(c => (CYR[lower(c)] === undefined ? c : c === lower(c) ? CYR[c] : CYR[lower(c)].charAt(0).toUpperCase() + CYR[lower(c)].slice(1))).join('');
  function word(wd) {
    wd = latin(wd);
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      if (/^[A-ZČŠŽĆĐ]$/.test(p) && !'AIOU'.includes(p)) return p;
      const { g } = split(w), n = g.length;
      let k = 0;
      if (n > 2 && STRESS[w]) {
        const at = [...STRESS[w]].findIndex(c => c !== lower(c));
        let seen = 0; k = -1;
        g.forEach((x, i) => { const len = x.reduce((m, c) => m + c.length, 0); if (k < 0 && at < seen + len) k = i; seen += len; });
      }
      return g.map(spell).map((x, i) => (n > 1 && i === k ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/sr.py reads this list too.
  const NAMES = ['nikola', 'jelena', 'marko', 'ana', 'anom', 'marija', 'mariju', 'marijom', 'petrović', 'beograd', 'beograda', 'beogradu', 'niš', 'niša', 'nišu', 'novi', 'sad', 'srbija', 'srbije', 'srbiju', 'srbiji', 'srpkinja', 'london', 'londonu', 'amerika', 'amerike', 'amerikanac', 'amerikanka', 'bog', 'boga', 'bogu', 'biblija', 'bibliju', 'isus', 'hristos', 'božić', 'jano', 'gospod', 'dunav', 'kalemegdan', 'studenica', 'soko', 'филип', 'љиљана', 'београд'];
  const LET = 'A-Za-zČĆĐŠŽčćđšžöÖşŞА-ЯЂЈЉЊЋЏа-яђјљњћџ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'sr',
    bcp47: 'sr-RS',
    name: 'Serbian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Nicholas and Sophie, until native
    // recordings replace them).
    speakers: { male: 'Nikola', female: 'Jelena' },
    testPhrase: 'Dobar dan! Kako ste?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-serbian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['lj', 'nj', 'dž']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Serbian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZČĆĐŠŽА-ЯЂЈЉЊЋЏ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZČĆĐŠŽ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Serbian changes for who is speaking and who is spoken to: {bio|bila} sam, I was (a man, a woman);
    // da li si {>gladan|gladna}, are you hungry (to a man, to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
