// Serbian sounds and spelling, for the Sounds tab. Serbian is written as it is said, one letter for one sound, in two
// alphabets: Latin first (č, ć, š, ž, đ; lj, nj, dž), then Cyrillic.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Serbian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Five clear vowels",
        items: [
          S("a", "vowel", "a", "hvala", "a", "A is open, as in father, but short. Serbian has five vowels, and each always sounds the same", ex("Hvala!", "Thank you!")),
          S("e", "vowel", "e", "pet", "e", "E is the e of bed, also at the end of a word, where it is never silent", ex("Molim te.", "Please.")),
          S("i", "vowel", "i", "ime", "ee", "I is ee, as in machine", ex("Vidimo se!", "See you!")),
          S("o", "vowel", "o", "more", "o", "O is the o of more, short, and it never glides away to oo", ex("Dobro.", "OK; good.")),
          S("u", "vowel", "u", "supa", "oo", "U is oo, as in rule", ex("U redu je.", "It's fine.")),
        ],
      },
      {
        key: "hats", title: "Sounds 2 · Letters with marks",
        items: [
          S("ch", "cons", "č", "čaj", "ch", "Č is ch, as in chair, a hard one", ex("Čaj, molim.", "Tea, please.")),
          S("tj", "cons", "ć", "noć", "ch", "Ć is a softer ch, made further forward, like the t and y in don't you", ex("Laku noć!", "Good night!")),
          S("sh", "cons", "š", "šest", "sh", "Š is sh, as in ship", ex("Još malo.", "A little more.")),
          S("zh", "cons", "ž", "žena", "zh", "Ž is the s of measure", ex("Može!", "OK!")),
          S("dj", "cons", "đ", "đak", "j", "Đ is a soft j, like the d and y in did you", ex("Doviđenja!", "Goodbye!")),
          S("dzh", "cons", "dž", "džem", "j", "D and ž together are one letter, a hard j, as in jam. It lives in words from Turkish and English", ex("Džem, molim.", "Jam, please.")),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · Consonants that surprise",
        items: [
          S("c", "cons", "c", "cena", "ts", "C is ts, as in cats, in every place", ex("Gde je centar?", "Where is the centre?")),
          S("j", "cons", "j", "jaje", "y", "J is y, as in yes", ex("Ja sam dobro.", "I'm fine.")),
          S("lj", "cons", "lj", "ljubav", "ly", "L and j together are one letter: the lli of million", ex("Ljuta paprika.", "A hot pepper.")),
          S("nj", "cons", "nj", "konj", "ny", "N and j together are one letter: the ny of canyon", ex("Još jedna knjiga.", "One more book.")),
          S("r", "cons", "r", "more", "r", "R is a tap of the tongue, as in Spanish or Italian. It is always said", ex("Sutra.", "Tomorrow.")),
          S("rvowel", "spell", "r", "crkva", "r", "Between consonants, r stands in for a vowel. Crkva, a church; trg, a square; Srbija, Serbia: just hum the r", ex("Na trgu.", "On the square."), ["r"]),
          S("stress", "spell", "1-2-3", "stanica", "1-2-3", "The strong syllable is almost never the last one. In a word of two syllables it is the first. Longer words have to be learned: the guide shows it in capitals", ex("Ne razumem.", "I don't understand."), ["u"]),
        ],
      },
      {
        key: "cyr1", title: "Cyrillic 1 · Old friends and false friends",
        items: [
          S("cyr-same", "spell", "а е о к м т ј", "мајка", "a e o k m t y", "Serbia writes in two alphabets, and everyone reads both. Shop signs are often Latin; schools, churches and offices prefer Cyrillic. These seven letters look and sound as you expect", ex("Како је мама?", "How is mum?"), ["к", "м", "а"]),
          S("cyr-v", "cons", "в", "вода", "v", "This letter looks like a B, and it is v", ex("Хвала!", "Thank you!")),
          S("cyr-n", "cons", "н", "не", "n", "This one looks like an H, and it is n", ex("Не знам.", "I don't know.")),
          S("cyr-r", "cons", "р", "рука", "r", "It looks like a P, and it is r. So a restaurant is ресторан", ex("Добро.", "Good.")),
          S("cyr-s", "cons", "с", "сестра", "s", "It looks like a C, and it is always s", ex("Седам, осам.", "Seven, eight.")),
          S("cyr-u", "vowel", "у", "суп", "oo", "It looks like a Y, and it is oo", ex("Сутра.", "Tomorrow.")),
          S("cyr-h", "cons", "х", "хлеб", "h", "It looks like an X, and it is h", ex("Хајде!", "Come on!")),
        ],
      },
      {
        key: "cyr2", title: "Cyrillic 2 · New shapes",
        items: [
          S("cyr-bgd", "spell", "б г д", "Београд", "b g d", "B, g and d. The name of Belgrade has all three", ex("Добар дан!", "Hello!"), ["б", "д"]),
          S("cyr-zilpf", "spell", "з и л п ф", "пиво", "z ee l p f", "Z, i, l, p and f. If you know Greek letters from school maths, l, p and f are old friends: lambda, pi and phi", ex("Зовем се Филип.", "My name is Filip."), ["з", "Ф", "и", "л", "п"]),
          S("cyr-c", "cons", "ц", "цена", "ts", "Ts, the Latin c", ex("Центар.", "The centre.")),
          S("cyr-hush", "spell", "ч ш ж", "чаша", "ch sh zh", "Ch, sh and zh: č, š and ž. The three hushing letters", ex("Шта је то?", "What is that?"), ["Ш"]),
          S("cyr-soft", "spell", "ћ ђ џ", "кућа", "ch j j", "The two soft ones, ć and đ, and hard dž. The first two were made for Serbian", ex("Лаку ноћ!", "Good night!"), ["ћ"]),
          S("cyr-ljnj", "spell", "љ њ", "књига", "ly ny", "Lj and nj: an l and an n that have swallowed a soft sign. One sound, one letter, and one key on the keyboard", ex("Волим те, Љиљана.", "I love you, Ljiljana."), ["Љ", "љ"]),
          S("cyr-read", "spell", "а = a", "пекара", "a = a", "You can read now. Пекара, a bakery; апотека, a pharmacy; полиција, the police; ресторан. In both alphabets the rule is the same: write as you speak, and read as it is written", ex("Апотека је ту.", "The pharmacy is here."), ["п"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
