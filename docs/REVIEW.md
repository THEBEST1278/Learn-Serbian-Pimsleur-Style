# Checking the Serbian: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday standard Serbian: *vi* with strangers, *ti* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Hvala* → *HVA-la*). It is made by rules in [app/lang.js](../app/lang.js): if the strong syllable of a long word is wrong, correct it in the `STRESS` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | standard Serbian, but relaxed: anything that sounds like a textbook, or like Croatian? |
| the strong syllables | please check the capitals in the guide for the long words. |
| `i-want-water` | *{Hteo|Htela} bih vodu*: natural in a café? |
| `very-hot`, `liked-it` | *mnogo*, or *jako*, or *baš*? |
| `keep-change` | *U redu je*: what you would say to a waiter? |
| `swim` | *Umem da plivam*, or *Znam da plivam*? |
| `half-past` | *Pola četiri*: understood everywhere as 3:30? |
| `god-willing`, `god-bless`, `thank-god`, `slava` | The faith unit: *Ako Bog da*, *Bog vas blagoslovio*, *Hvala Bogu*, *Srećna slava*. Is it what believers say today? |
| `story-over` | *I živeli su srećno do kraja života*: the usual end of a fairy tale? |
| `bratac` (song) | Our own simple words to Frère Jacques: do they sound natural? |
| `jano` | *Ajde, Jano*, as it is usually sung? |
| `himna` | The first verse, checked against the official text? |
| `bozic` | *Božić, Božić bata*, as children say it? |
| `psalam` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
