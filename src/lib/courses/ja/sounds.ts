/** The sound clinic: Japanese sounds that English speakers tend to get wrong (pitch, long vowels, double consonants, ん, the r, the particles は へ を). Words are in house romaji. */

import type { Drill } from "@/lib/course/types";

export const drills: Drill[] = [
  {
    id: "long-vowels", title: "Long and short vowels", short: "obasan or obaasan: hold the vowel", level: "Essential", check: "word",
    tip: "Japanese vowels come in short and long, and the length changes the word. A long vowel lasts two beats, like holding a note: “oba-a-san” (grandmother) against “oba-san” (aunt). Don't change the vowel's color, just keep it going.",
    steps: ["Say “obasan” (aunt) with each vowel one beat.", "Now say “obaasan” (grandmother): hold the second a for two full beats.", "Do the same with i, u, e and o: “ojisan” and “ojiisan”, “yuki” and “yuuki”."],
    mistake: "Making every vowel short, so “obaasan” (grandmother) sounds like “obasan” (aunt), or “yuuki” (courage) like “yuki” (snow).",
    items: [
      [{ es: "obasan", en: "aunt" }, { es: "obaasan", en: "grandmother" }],
      [{ es: "ojisan", en: "uncle" }, { es: "ojiisan", en: "grandfather" }],
      [{ es: "yuki", en: "snow" }, { es: "yuuki", en: "courage" }],
      [{ es: "tori", en: "bird" }, { es: "toori", en: "street" }],
      [{ es: "kado", en: "corner" }, { es: "kaado", en: "card" }],
    ],
    sentences: [{ es: "Obaasan wa ogenki desu.", en: "My grandmother is well." }, { es: "Yuki ga furimashita.", en: "It snowed." }, { es: "Kaado o kudasai.", en: "A card, please." }],
  },
  {
    id: "double", title: "Double consonants", short: "kite or kitte: a tiny pause", level: "Essential", check: "word",
    tip: "A small っ (written as a doubled consonant) is a very short stop before the next sound: the mouth gets ready for the consonant and holds it for a beat. “ki-tte” (stamp) has a silent beat in the middle that “kite” (come) doesn't.",
    steps: ["Say “kite” (come) smoothly.", "Now say “kitte” (stamp): stop after “ki” for one beat, with your tongue ready for the t, then release.", "With k, s, t and p, close the sound for a beat, then let it go."],
    mistake: "Skipping the pause, so “kitte” (stamp) sounds like “kite” (come) and “zasshi” (magazine) like “zashi”.",
    items: [
      [{ es: "kite", en: "come" }, { es: "kitte", en: "stamp" }],
      [{ es: "oto", en: "sound" }, { es: "otto", en: "husband" }],
      [{ es: "saka", en: "slope" }, { es: "sakka", en: "author" }],
      [{ es: "kokai", en: "regret" }, { es: "kokkai", en: "parliament" }],
      [{ es: "ichi", en: "one" }, { es: "itchi", en: "match" }],
    ],
    sentences: [{ es: "Kitte o kudasai.", en: "A stamp, please." }, { es: "Zasshi o kaimashita.", en: "I bought a magazine." }, { es: "Chotto matte kudasai.", en: "Wait a moment, please." }],
  },
  {
    id: "n", title: "The sound ん", short: "hon, honya, sanpo: a full beat of its own", level: "Next", check: "word",
    tip: "ん is a full beat by itself, not part of the vowel before it. At the end of a word it is a hum (hon); before m, b or p it is an “m” (sanpo); before k or g it is a back-of-the-throat “ng”; before a vowel it is a nasal hum on the vowel (hon'ya).",
    steps: ["Say “hon” (book) and hold the n as a hum for a beat.", "Say “sanpo” (walk): the n becomes an m before the p.", "Say “hon'ya” (bookshop): keep the n separate from the ya, not “ho-nya”."],
    mistake: "Running the n into the next sound, so “hon'ya” becomes “honya” (a different word, ほにゃ) and “kin'en” (no smoking) becomes “kinen”.",
    items: [
      [{ es: "hon", en: "book" }],
      [{ es: "sanpo", en: "walk" }],
      [{ es: "shinbun", en: "newspaper" }],
      [{ es: "hon'ya", en: "bookshop" }],
      [{ es: "kin'en", en: "no smoking" }, { es: "kinen", en: "memorial" }],
    ],
    sentences: [{ es: "Hon'ya e ikimasu.", en: "I'm going to the bookshop." }, { es: "Shinbun o yomimasu.", en: "I read the newspaper." }, { es: "Kyō wa sanpo shimashita.", en: "I took a walk today." }],
  },
  {
    id: "r", title: "The Japanese r", short: "ringo, arigatou: a quick tap", level: "Essential", check: "word",
    tip: "The Japanese r is a single quick tap of the tongue tip on the ridge behind your top teeth, like the “tt” in the American “butter” or the “d” in “ladder”. It is not the English r, and not the rolled r of Spanish.",
    steps: ["Say “butter” fast, in the American way, and feel the tongue tap.", "Use that tap at the start of a word: “ra, ri, ru, re, ro”.", "Say “ringo”, “arigatou” and “sora” with the same light tap."],
    mistake: "Pulling the tongue back for an English r (“wringo”), or rolling it for several beats.",
    items: [
      [{ es: "ringo", en: "apple" }],
      [{ es: "arigatou", en: "thank you" }],
      [{ es: "sora", en: "sky" }],
      [{ es: "kirei", en: "pretty" }],
      [{ es: "ryokou", en: "trip" }],
    ],
    sentences: [{ es: "Ringo o kudasai.", en: "An apple, please." }, { es: "Ryokou wa tanoshikatta desu.", en: "The trip was fun." }, { es: "Kirei na sora desu ne.", en: "What a beautiful sky." }],
  },
  {
    id: "particles", title: "Particles は, へ, を", short: "wa, e, o: spelled one way, said another", level: "Essential", check: "phrase",
    tip: "Three particles are written with one kana and said with another sound. は (ha) is said “wa”, へ (he) is said “e”, and を is said “o”. In this course they are written the way they are said: “watashi wa”, “gakkou e”, “mizu o”. Say them lightly, as part of the word before.",
    steps: ["Say “watashi wa Yui desu” and keep “wa” soft, joined to “watashi”.", "Say “gakkou e ikimasu”: “e” is short and clear.", "Say “mizu o kudasai”: “o” is short and round, like in “go”."],
    mistake: "Saying the particle as its kana letter (“watashi ha”) or stressing it as a word of its own.",
    items: [
      [{ es: "watashi wa", en: "as for me" }],
      [{ es: "gakkou e", en: "to school" }],
      [{ es: "mizu o", en: "water (object)" }],
    ],
    sentences: [{ es: "Watashi wa gakusei desu.", en: "I'm a student." }, { es: "Eki e ikimasu.", en: "I'm going to the station." }, { es: "Mizu o kudasai.", en: "Water, please." }],
  },
  {
    id: "pitch", title: "Pitch accent", short: "nihon, sakana: the voice rises and falls", level: "Challenge", check: "phrase",
    tip: "Japanese doesn't stress syllables as English does. Each word has a pitch pattern: some syllables are high, others low, and a drop in pitch marks the accent. The first beat is usually low if the second is high (ha-SHI, bridge), and high if the second is low (HA-shi, chopsticks). Listen first, then copy the melody, not the loudness.",
    steps: ["Say each beat at the same length and volume: “sa-ka-na”.", "Keep the first beat low and raise the voice on the next ones, dropping at the end of the word: low-high-high.", "Copy the model's melody in a whole sentence, not only the word."],
    mistake: "Stressing a syllable loudly, as English does (“saKAna”), instead of moving the pitch up and down.",
    items: [
      [{ es: "nihon", en: "Japan" }],
      [{ es: "sakana", en: "fish" }],
      [{ es: "ohayou", en: "good morning" }],
    ],
    sentences: [{ es: "Ohayou gozaimasu.", en: "Good morning." }, { es: "Sakana ga suki desu.", en: "I like fish." }, { es: "Nihon e ikimasu.", en: "I'm going to Japan." }],
  },
];
