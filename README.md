# Learn Serbian by Ear

*Srpski na sluh · Српски на слух*

A free, audio-first course in **spoken Serbian**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in
capitals: *Izvinite* is *ee-ZVEE-nee-teh*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Serbian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, in both alphabets, and how words change, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep in step by
  hand. Serbian is written as it is said, one letter for one sound, in Latin and in Cyrillic; the guide reads both.
  Only the strong syllable can't be seen: in words of two syllables it is the first, and longer words are listed in
  `STRESS`, with the strong vowel as a capital.
- **Sounds** ([app/letters.js](app/letters.js)): the five vowels, the letters with marks (*č*, *ć*, *š*, *ž*, *đ*), *lj*
  and *nj*, *r* as a vowel, and then the **Cyrillic alphabet** in 14 cards. **Read** shows phrases you know by ear in
  Serbian spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 14 cards that show how the ends of words change
  (*Beograd*, *u Beogradu*) and how verbs follow *da*.
- **Listen › Tricky sounds:** 14 pairs one sound apart: with a mark or without (*sok* / *šok*, *koza* / *koža*), *l* or
  *lj* (*bole* / *bolje*), *n* or *nj* (*mane* / *manje*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Serbian → English) and *How do you say…?* (English → Serbian).
- **Polite and friendly.** With people you don't know, *vi* (*Kako ste?*); with friends and children, *ti* (*Kako
  si?*). Each meaning says which one a phrase is.
- **A man and a woman** say some things differently (*bio sam*, *bila sam*). You learn the forms of the voice you
  pick, and hear both.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *lek*, a medicine, in *lekar*, a doctor; *bol*, pain, in *bolnica*,
  a hospital.
- **Songs:** *Bratac Marko* (Frère Jacques), *Ajde, Jano*, the national anthem *Bože pravde*, the children's Christmas
  verses *Božić, Božić bata*, and Psalm 23 in plain Serbian.

### The voices

Microsoft's Serbian neural voices, Nicholas (called Nikola here) and Sophie (Jelena), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 541 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 31 sound and letter cards, 14 word-building cards and 14 sound pairs.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Serbian the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/sr.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-water', "I'd like a water", '{Hteo|Htela} bih vodu.', 'A man says [hteo], a woman [htela].'),
I('my-name', 'my name is {Nikola|Jelena}', 'Zovem se {Nikola|Jelena}.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
