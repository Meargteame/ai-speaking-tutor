/** The sound clinic: Italian sounds that English speakers tend to get wrong (double consonants, soft and hard c and g, gli and gn, the rolled r, z, the written accent). */

import type { Drill } from "@/lib/course/types";

export const drills: Drill[] = [
  {
    id: "double", title: "Double consonants", short: "pala or palla: hold the sound", level: "Essential", check: "word",
    tip: "In Italian a double consonant is really longer, and it changes the word. Hold the sound for an extra beat, as if you were stopping for a moment in the middle: “pa-lla”, not “pa-la”.",
    steps: ["Say “pala” (shovel) smoothly.", "Now say “palla” (ball): close your tongue on the l, hold it for a beat, then let go.", "With p, t, c and b, stop the air completely for a beat, then release it."],
    mistake: "Saying one consonant for two, so “nonno” (grandfather) sounds like “nono” (ninth) and “penne” sounds like “pene”.",
    items: [
      [{ es: "pala", en: "shovel" }, { es: "palla", en: "ball" }],
      [{ es: "caro", en: "dear" }, { es: "carro", en: "cart" }],
      [{ es: "sete", en: "thirst" }, { es: "sette", en: "seven" }],
      [{ es: "nono", en: "ninth" }, { es: "nonno", en: "grandfather" }],
      [{ es: "casa", en: "house" }, { es: "cassa", en: "cash desk" }],
    ],
    sentences: [{ es: "Mio nonno ha sette anni più di me.", en: "My grandfather is seven years older than me." }, { es: "Ho sete: vorrei una bella birra.", en: "I'm thirsty: I'd like a nice beer." }, { es: "La palla è nella cassa.", en: "The ball is in the box." }],
  },
  {
    id: "c-g", title: "Soft and hard C and G", short: "cena or casa: c before e or i", level: "Essential", check: "word",
    tip: "C and g have two sounds. Before e or i they are soft: c as “ch” in “chair” (cena), g as “j” in “jam” (gelato). Before a, o, u, or with an h, they are hard, as in “cat” and “go” (casa, gatto, che, ghiaccio).",
    steps: ["Before e and i, say c as the “ch” in “cheese”: “ci-nè-ma”.", "Before a, o and u, say c like the “c” in “cat”: “ca-sa”.", "To keep the hard sound before e or i, Italian adds an h: “che”, “chi”, “ghi”."],
    mistake: "Saying “chiesa” (church) with a soft c, or “cinema” with a hard one (“kinema”), or “gelato” with a hard g.",
    items: [
      [{ es: "cena", en: "dinner" }, { es: "casa", en: "house" }],
      [{ es: "gelato", en: "ice cream" }, { es: "gatto", en: "cat" }],
      [{ es: "cinema", en: "cinema" }, { es: "che", en: "what" }],
      [{ es: "ciao", en: "hi" }, { es: "chi", en: "who" }],
      [{ es: "giro", en: "tour" }, { es: "gara", en: "race" }],
    ],
    sentences: [{ es: "Che cosa c'è per cena?", en: "What's for dinner?" }, { es: "Chi vuole un gelato?", en: "Who wants an ice cream?" }, { es: "Il gatto è in casa.", en: "The cat is in the house." }],
  },
  {
    id: "gli-gn", title: "GLI and GN", short: "famiglia, bagno: sounds with no English twin", level: "Essential", check: "word",
    tip: "Gn is like the “ny” in “canyon”: one smooth sound, not g then n. Gli is like the “lli” in “million”, said with the middle of the tongue against the roof of your mouth.",
    steps: ["For gn, say “canyon” slowly and keep the “ny” in the middle: “bagno”.", "For gli, say “million” and keep the “lli”: “fa-mi-glia”.", "Press the flat of your tongue against the roof of your mouth for both."],
    mistake: "Saying “bagno” as “bag-no” or “famiglia” as “fa-mi-lia” (like Lia) or “fa-mi-glee-a”.",
    items: [
      [{ es: "famiglia", en: "family" }],
      [{ es: "figlio", en: "son" }],
      [{ es: "bagno", en: "bathroom" }],
      [{ es: "lasagna", en: "lasagne" }],
      [{ es: "sogno", en: "dream" }],
    ],
    sentences: [{ es: "La mia famiglia ha un bagno nuovo.", en: "My family has a new bathroom." }, { es: "Mio figlio mangia la lasagna.", en: "My son is eating lasagne." }, { es: "Ho fatto un sogno bellissimo.", en: "I had a beautiful dream." }],
  },
  {
    id: "r", title: "The rolled R", short: "arrivederci: a quick tap of the tongue", level: "Next", check: "word",
    tip: "The Italian r is not the English r. Tap the tip of your tongue against the ridge just behind your top teeth, like the “tt” in “butter” said fast. At the start of a word, or when it is double (carro), tap two or three times.",
    steps: ["Say “butter” quickly in an American accent and notice the tap in the middle.", "Make that tap on its own: “ta-ta-ta”, then “ra-ra-ra”.", "Between vowels, one tap: “caro”. Double, roll it: “carro”."],
    mistake: "Using the English r (the tongue curled back and not touching), which makes Italian sound foreign.",
    items: [
      [{ es: "caro", en: "dear" }, { es: "carro", en: "cart" }],
      [{ es: "parola", en: "word" }],
      [{ es: "arrivederci", en: "goodbye" }],
      [{ es: "grazie", en: "thanks" }],
      [{ es: "prego", en: "you're welcome" }],
    ],
    sentences: [{ es: "Arrivederci e grazie a tutti.", en: "Goodbye and thank you all." }, { es: "Prego, il caffè è pronto.", en: "You're welcome, the coffee is ready." }, { es: "Il treno parte tra poco.", en: "The train leaves soon." }],
  },
  {
    id: "z", title: "The letter Z", short: "pizza or zero: ts and dz", level: "Next", check: "word",
    tip: "Z has two sounds. In “pizza”, “grazie” and “zio” it is a quick “ts”, like the end of “cats”. In “zero”, “zanzara” and “mezzo” it is “dz”, like the end of “beds”. Double z is longer.",
    steps: ["Say “cats” and keep the “ts” sound: “pi-tsa”.", "Say “beds” and keep the “dz” sound: “dze-ro”.", "Hold double z for an extra beat: “piz-za”."],
    mistake: "Saying z as the English z of “zoo” in every word, so “pizza” sounds like “peezza”.",
    items: [
      [{ es: "pizza", en: "pizza" }],
      [{ es: "grazie", en: "thanks" }],
      [{ es: "zero", en: "zero" }],
      [{ es: "mezzo", en: "half" }],
      [{ es: "zucchero", en: "sugar" }],
    ],
    sentences: [{ es: "Grazie, una pizza e mezzo litro d'acqua.", en: "Thanks, a pizza and half a liter of water." }, { es: "Zero zucchero, per favore.", en: "No sugar, please." }, { es: "Sono le tre e mezzo.", en: "It's half past three." }],
  },
  {
    id: "accent", title: "The written accent", short: "papa or papà: stress on the last vowel", level: "Challenge", check: "accent",
    tip: "Italian words are usually stressed on the second-to-last syllable, so a written accent marks the exception: the stress falls on the last vowel (città, caffè, papà). A few small words use it to tell two words apart (e and è).",
    steps: ["Say “caffè” with a strong end: “caf-FÈ”, not “CAF-fe”.", "Say “città” as “chit-TÀ”.", "Compare “papa” (the Pope, PA-pa) and “papà” (dad, pa-PÀ)."],
    mistake: "Stressing every word near the beginning, so “città” becomes “CITta” and “caffè” becomes “CAFfe”.",
    items: [
      [{ es: "papa", en: "pope" }, { es: "papà", en: "dad" }],
      [{ es: "e", en: "and" }, { es: "è", en: "is" }],
      [{ es: "caffè", en: "coffee" }],
      [{ es: "città", en: "city" }],
      [{ es: "perché", en: "why, because" }],
    ],
    sentences: [{ es: "Papà beve un caffè in città.", en: "Dad drinks a coffee in the city." }, { es: "Perché è tardi?", en: "Why is it late?" }, { es: "La città è bella e grande.", en: "The city is beautiful and big." }],
  },
];
