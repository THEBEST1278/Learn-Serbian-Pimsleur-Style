# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday standard Serbian** as spoken in Belgrade: *šta*, *mleko*, *hleb*, *voz*, *ko*, and *da* with a verb where
  other languages have an infinitive (*mogu da platim*). Phrases are in Latin letters. Say in the meaning which you a
  phrase uses: `(politely)` or `(to a friend)`.
- **Marks:** `{bio|bila}` is the speaker's form, a man's and a woman's; `{>bio|bila}` the listener's.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. Add a new word of three or
  more syllables to `STRESS`, with its strong vowel as a capital.
- **Numbers** are written as words.
- **Notes:** a note can have Serbian in it, in [square brackets]; the Serbian voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
