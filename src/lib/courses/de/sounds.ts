/** The sound clinic: German sounds that English speakers tend to get wrong (ch, the umlauts ü ö ä, w and v, z, sch sp st, the r, long and short vowels). */

import type { Drill } from "@/lib/course/types";

export const drills: Drill[] = [
  {
    id: "ch", title: "The ch sounds", short: "ich or ach: two different ch", level: "Essential", check: "word",
    tip: "German ch has two sounds. After e, i, ä, ö, ü and consonants (ich, Milch, nicht) it is a soft hiss, like the “h” in “huge” said with a little extra air. After a, o, u (ach, Buch, Nacht) it is further back in the throat, like clearing it very gently. It is never “k” or “ch” as in “chair”.",
    steps: ["Say “hue” and push the air out over your tongue: that is the soft ch of “ich”.", "For the back ch, say “ah” and roughen the end of it at the back of your throat: “ach”.", "Compare “ich” (soft) and “ach” (back) until you can feel the difference."],
    mistake: "Saying ch as “k” (“ik”) or as English “ch” (“itch”), so “ich” sounds like “ick”.",
    items: [
      [{ es: "ich", en: "I" }, { es: "ach", en: "oh" }],
      [{ es: "Milch", en: "milk" }, { es: "Buch", en: "book" }],
      [{ es: "nicht", en: "not" }, { es: "Nacht", en: "night" }],
      [{ es: "Kirche", en: "church" }, { es: "Kuchen", en: "cake" }],
      [{ es: "Licht", en: "light" }, { es: "lachen", en: "to laugh" }],
    ],
    sentences: [{ es: "Ich möchte nicht in die Kirche.", en: "I don't want to go to church." }, { es: "Das Buch ist nicht schlecht.", en: "The book is not bad." }, { es: "Gute Nacht, ich mache das Licht aus.", en: "Good night, I'm turning off the light." }],
  },
  {
    id: "umlauts", title: "Ü, Ö and Ä", short: "schon or schön: the dots change the word", level: "Essential", check: "accent",
    tip: "The two dots are not decoration: they change the vowel and the meaning. Ü has no English twin: round your lips for “oo” but say “ee”. Ö: round your lips for “oh” but say “eh”. Ä sounds like the “e” in “bed”.",
    steps: ["For ü, say “ee” and hold it, then round your lips into a tight “oo” shape without moving your tongue.", "For ö, say “eh” and round your lips for “oh”.", "For ä, say “eh” as in “bed”: it is not “ah”."],
    mistake: "Dropping the dots, so “schön” (beautiful) becomes “schon” (already) and “Tür” (door) sounds like “tour”.",
    items: [
      [{ es: "schon", en: "already" }, { es: "schön", en: "beautiful" }],
      [{ es: "Bruder", en: "brother" }, { es: "Brüder", en: "brothers" }],
      [{ es: "Kuchen", en: "cake" }, { es: "Küchen", en: "kitchens" }],
      [{ es: "Zug", en: "train" }, { es: "Züge", en: "trains" }],
      [{ es: "Tür", en: "door" }, { es: "Tier", en: "animal" }],
    ],
    sentences: [{ es: "Das ist schön, aber ich bin schon müde.", en: "That is beautiful, but I am already tired." }, { es: "Meine Brüder kochen in der Küche.", en: "My brothers are cooking in the kitchen." }, { es: "Die Tür ist zu.", en: "The door is closed." }],
  },
  {
    id: "w-v", title: "W and V", short: "Wein or Vater: w is v, v is f", level: "Essential", check: "word",
    tip: "German w sounds like English “v”: “Wein” is “vine”. German v usually sounds like English “f”: “Vater” is “FAH-ter”. In foreign words (Vase, Video) v is a “v” again.",
    steps: ["Say w as the English v: “Wasser” starts like “vase”.", "Say v as an English f: “Vogel” starts like “fogel”.", "Practice the pair Wein and fein: only the first sound differs."],
    mistake: "Reading w as English “w” (“Wasser” as “wasser”) and v as “v” (“Vater” as “vater”).",
    items: [
      [{ es: "Wein", en: "wine" }, { es: "fein", en: "fine" }],
      [{ es: "Wetter", en: "weather" }],
      [{ es: "Vater", en: "father" }],
      [{ es: "viel", en: "much" }],
      [{ es: "Vogel", en: "bird" }],
    ],
    sentences: [{ es: "Mein Vater trinkt viel Wasser.", en: "My father drinks a lot of water." }, { es: "Wie ist das Wetter in Wien?", en: "What is the weather like in Vienna?" }, { es: "Der Vogel ist weg.", en: "The bird is gone." }],
  },
  {
    id: "z-sch", title: "Z, SCH, SP and ST", short: "Zeit, Schule, Straße: sounds at the start of a word", level: "Next", check: "word",
    tip: "Z is always “ts”, as at the end of “cats”: “Zeit” is “tsite”. Sch is “sh”. At the start of a word, sp and st are “shp” and “sht”: “sprechen” is “SHPRE-chen”, “Straße” is “SHTRAH-sse”.",
    steps: ["Say “cats” and keep the “ts” for the start of a word: “zwei”.", "Say sch as the English “sh”: “Schule”.", "Start sp and st with “sh”: “sprechen”, “Straße”."],
    mistake: "Saying z as English “z” (“zoo”), so “zwei” starts like “zoo-ay”, and “sprechen” as “sprechen” without the sh.",
    items: [
      [{ es: "Zeit", en: "time" }],
      [{ es: "zwei", en: "two" }],
      [{ es: "Schule", en: "school" }],
      [{ es: "Straße", en: "street" }],
      [{ es: "sprechen", en: "to speak" }],
    ],
    sentences: [{ es: "Wir haben zwei Stunden Zeit.", en: "We have two hours of time." }, { es: "Die Schule ist in der Straße da.", en: "The school is in that street." }, { es: "Sprechen Sie Englisch?", en: "Do you speak English?" }],
  },
  {
    id: "r", title: "The German R", short: "rot, Brot, Bruder: at the back of the throat", level: "Next", check: "word",
    tip: "The German r is made in the back of the throat, like a soft gargle, not with the tongue tip. At the end of a word or syllable (Wasser, Bruder, vier) it almost turns into a short “uh”.",
    steps: ["Gargle softly with no water: that is the sound, only gentler.", "Say “rot” (red) with that sound at the start.", "At the end of a word, relax: “Bruder” ends in a light “uh”, not an English “r”."],
    mistake: "Using the English r (tongue curled back), which sounds foreign, or a strong French-style r.",
    items: [
      [{ es: "rot", en: "red" }],
      [{ es: "Brot", en: "bread" }],
      [{ es: "Bruder", en: "brother" }],
      [{ es: "vier", en: "four" }],
      [{ es: "Wasser", en: "water" }],
    ],
    sentences: [{ es: "Mein Bruder isst rotes Brot.", en: "My brother eats red bread." }, { es: "Ich möchte vier Wasser, bitte.", en: "I'd like four waters, please." }, { es: "Der Reiter ist rot.", en: "The rider is red." }],
  },
  {
    id: "long-short", title: "Long and short vowels", short: "Staat or Stadt: how long the vowel is", level: "Next", check: "word",
    tip: "German vowels are long or short, and it changes the word. A vowel before one consonant is usually long (Staat, bieten), and before two consonants it is short (Stadt, bitten). Hold a long vowel for an extra beat and clip a short one.",
    steps: ["Say “Staat” (state) with a long “ah”.", "Say “Stadt” (city) with a short, clipped “a”.", "A double consonant (bitten, Mitte) means the vowel before it is short."],
    mistake: "Giving every vowel the same length, so “Staat” and “Stadt” sound the same.",
    items: [
      [{ es: "Stadt", en: "city" }, { es: "Staat", en: "state" }],
      [{ es: "bitten", en: "to ask" }, { es: "bieten", en: "to offer" }],
      [{ es: "Mitte", en: "middle" }, { es: "Miete", en: "rent" }],
      [{ es: "offen", en: "open" }, { es: "Ofen", en: "oven" }],
      [{ es: "kam", en: "came" }, { es: "Kamm", en: "comb" }],
    ],
    sentences: [{ es: "Die Miete in der Stadt ist hoch.", en: "The rent in the city is high." }, { es: "Der Ofen ist offen.", en: "The oven is open." }, { es: "Ich wohne in der Mitte der Stadt.", en: "I live in the middle of the city." }],
  },
];
