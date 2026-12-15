/** The sound clinic: Spanish sounds that English speakers tend to get wrong. */

export type Word = { es: string; en: string };
export type Drill = {
  id: string;
  title: string;
  /** One line for the sound map. */
  short: string;
  /** Plain-English tip, written for an English speaker. */
  tip: string;
  /** How to make the sound, step by step. */
  steps: string[];
  /** What English speakers usually do instead. */
  mistake: string;
  /** Essential sounds come first; the rest sharpen your accent. */
  level: "Essential" | "Next" | "Challenge";
  /** Which kind of check fits: `word` matches one word, `accent` must also respect the written accent, `phrase` scores a whole phrase. */
  check: "word" | "accent" | "phrase";
  items: Word[][]; // each entry is a pair (or a single word) to practise
  /** Short everyday sentences using the sound, for the "In sentences" stage. */
  sentences: Word[];
};

export const drills: Drill[] = [
  {
    id: "vowels", title: "Five clean vowels", short: "a, e, i, o, u: short and pure", level: "Essential", check: "word",
    tip: "Spanish has only five vowel sounds, and each one is short and pure. Don’t slide into a second sound the way English does: “no” is not “now”, and “me” is not “may-ee”.",
    steps: ["Say the vowel and hold your mouth still the whole time.", "a = “ah”, e = “eh”, i = “ee”, o = “oh”, u = “oo”.", "Keep every vowel the same length, even at the end of a word."],
    mistake: "Gliding o into “ow” and e into “ay”, and reducing unstressed vowels to a lazy “uh”.",
    items: [[{ es: "mesa", en: "table" }], [{ es: "no", en: "no" }], [{ es: "sopa", en: "soup" }], [{ es: "uno", en: "one" }], [{ es: "libro", en: "book" }], [{ es: "pelo", en: "hair" }]],
    sentences: [{ es: "Mi mesa es negra.", en: "My table is black." }, { es: "No tengo uno.", en: "I don’t have one." }, { es: "El libro es de Pepe.", en: "The book is Pepe’s." }],
  },
  {
    id: "r", title: "R and RR", short: "The tap and the roll", level: "Essential", check: "word",
    tip: "A single r between vowels is a quick tap of the tongue, like the tt in American “butter”. A double rr (or an r at the start of a word) is a roll. They make different words, so the difference matters.",
    steps: ["Tap: touch the tip of your tongue just behind your top teeth, once, quickly.", "Roll: keep the tongue loose and let the air make it flutter, like a purr.", "Start with the tap in “pero”, then add more air for “perro”."],
    mistake: "Using the English curled r, which Spanish doesn’t have at all.",
    items: [
      [{ es: "pero", en: "but" }, { es: "perro", en: "dog" }],
      [{ es: "caro", en: "expensive" }, { es: "carro", en: "car" }],
      [{ es: "coro", en: "choir" }, { es: "corro", en: "I run" }],
      [{ es: "pera", en: "pear" }, { es: "perra", en: "female dog" }],
    ],
    sentences: [{ es: "El perro corre rápido.", en: "The dog runs fast." }, { es: "Pero yo quiero otro carro.", en: "But I want another car." }, { es: "Para mí, la pera es cara.", en: "For me, the pear is expensive." }],
  },
  {
    id: "bv", title: "B and V", short: "They sound the same", level: "Essential", check: "word",
    tip: "In Spanish b and v are the same sound. Between vowels it is soft: your lips almost touch but don’t close. Never put your teeth on your lip like the English v.",
    steps: ["At the start of a phrase, close your lips fully: a normal b.", "Between vowels, let the lips almost touch and let air slip through.", "Keep your teeth away from your lip every time."],
    mistake: "Biting the lower lip for v, so “vaca” sounds like “vah-ca” with an English v.",
    items: [[{ es: "vaca", en: "cow" }], [{ es: "vino", en: "wine" }], [{ es: "uva", en: "grape" }], [{ es: "barco", en: "boat" }], [{ es: "lavar", en: "to wash" }], [{ es: "abuelo", en: "grandfather" }]],
    sentences: [{ es: "La vaca bebe agua.", en: "The cow drinks water." }, { es: "Vivo en un barrio bonito.", en: "I live in a nice neighbourhood." }, { es: "Voy a la villa en bus.", en: "I’m going to the village by bus." }],
  },
  {
    id: "h", title: "Silent H", short: "Written, never said", level: "Essential", check: "word",
    tip: "The letter h is never pronounced in Spanish. Just say the vowel after it: “hola” is “ola”, and “hotel” is “o-TEL”.",
    steps: ["Look at the word, ignore the h.", "Start straight on the vowel.", "Ch is different: that one is a real sound (see CH, QU and GU)."],
    mistake: "Breathing out an English h at the start: “hhh-ola”.",
    items: [[{ es: "hola", en: "hello" }], [{ es: "hotel", en: "hotel" }], [{ es: "hablar", en: "to speak" }], [{ es: "hermano", en: "brother" }], [{ es: "huevo", en: "egg" }], [{ es: "ahora", en: "now" }]],
    sentences: [{ es: "Hola, hermano. ¿Cómo estás hoy?", en: "Hi, brother. How are you today?" }, { es: "Hablo con mi hermana ahora.", en: "I’m talking to my sister now." }, { es: "Hay huevos en el hotel.", en: "There are eggs in the hotel." }],
  },
  {
    id: "stress", title: "Which syllable is stressed", short: "Accents change the meaning", level: "Essential", check: "accent",
    tip: "A written accent marks the strong syllable, and it can change the meaning. Say the stressed syllable louder and a little longer: está (is) vs esta (this).",
    steps: ["Find the accent mark, that syllable is the strong one.", "No accent mark? Words ending in a vowel, n or s are stressed on the second-to-last syllable. Others on the last.", "Make the strong syllable louder and longer, the rest light."],
    mistake: "Stressing every syllable evenly, or using English stress patterns.",
    items: [
      [{ es: "está", en: "he/she is" }, { es: "esta", en: "this" }],
      [{ es: "papá", en: "dad" }, { es: "papa", en: "potato" }],
      [{ es: "bebé", en: "baby" }, { es: "bebe", en: "drinks" }],
      [{ es: "canto", en: "I sing" }, { es: "cantó", en: "he/she sang" }],
      [{ es: "hablo", en: "I speak" }, { es: "habló", en: "he/she spoke" }],
    ],
    sentences: [{ es: "Mi papá está aquí.", en: "My dad is here." }, { es: "Esta papa es grande.", en: "This potato is big." }, { es: "Ella habló y yo hablo.", en: "She spoke and I speak." }],
  },
  {
    id: "jg", title: "J and G", short: "The throat sound", level: "Next", check: "word",
    tip: "J, and g before e or i, is a rasp from the back of the throat, like a strong English h as in “hat”, or a gentle clearing of the throat.",
    steps: ["Say an English “h”, then push it back and add a little friction.", "Don’t use the soft English j (as in “jam”), Spanish j is never that.", "The same sound appears in g before e or i: “gente”, “gigante”."],
    mistake: "Saying j like English “j” (as in “jump”) or like “y”.",
    items: [[{ es: "jamón", en: "ham" }], [{ es: "rojo", en: "red" }], [{ es: "gente", en: "people" }], [{ es: "mujer", en: "woman" }], [{ es: "naranja", en: "orange" }], [{ es: "viaje", en: "trip" }]],
    sentences: [{ es: "La gente come jamón.", en: "People eat ham." }, { es: "Mi viaje es en julio.", en: "My trip is in July." }, { es: "Esa mujer tiene un coche rojo.", en: "That woman has a red car." }],
  },
  {
    id: "d", title: "Soft D", short: "Like the th in “this”", level: "Next", check: "word",
    tip: "Between vowels and at the end of a word, d is soft: the tongue lightly touches the teeth, like the th in “this”. At the start of a phrase or after n or l it is a normal d.",
    steps: ["Put the tongue tip just behind or between your teeth.", "Let it barely touch, don’t block the air.", "Practise “nada”, “todo”, “lado” slowly, then at speed."],
    mistake: "A hard English d in every position, which makes “nada” sound too sharp.",
    items: [[{ es: "nada", en: "nothing" }], [{ es: "todo", en: "all" }], [{ es: "lado", en: "side" }], [{ es: "miedo", en: "fear" }], [{ es: "ciudad", en: "city" }], [{ es: "verdad", en: "truth" }]],
    sentences: [{ es: "Todo está dicho, nada más.", en: "Everything is said, nothing more." }, { es: "Vivo en una ciudad grande.", en: "I live in a big city." }, { es: "Dime la verdad, de verdad.", en: "Tell me the truth, really." }],
  },
  {
    id: "ny", title: "Ñ and LL / Y", short: "The “ny” and “y” sounds", level: "Next", check: "word",
    tip: "Ñ is the “ny” in “canyon”. LL and y are most often like the English y in “yes” (in some countries they sound more like j in “jam”). Both are fine.",
    steps: ["For ñ, press the middle of your tongue to the roof of your mouth: “ny”.", "For ll and y, start like “yes”.", "Listen to the model, then match the pattern you hear."],
    mistake: "Saying ñ as a plain n (“mañana” becomes “manana”), or ll like the English l in “hello”.",
    items: [[{ es: "niño", en: "child" }], [{ es: "mañana", en: "tomorrow" }], [{ es: "señor", en: "sir" }], [{ es: "calle", en: "street" }], [{ es: "pollo", en: "chicken" }], [{ es: "llave", en: "key" }]],
    sentences: [{ es: "Mañana el niño va a España.", en: "Tomorrow the boy goes to Spain." }, { es: "La calle es pequeña.", en: "The street is small." }, { es: "Quiero pollo con la llave.", en: "I want chicken with the key." }],
  },
  {
    id: "cz", title: "C, Z and S", short: "Soft c, z, and plain s", level: "Next", check: "word",
    tip: "In Latin America, c before e or i, and z, sound like s. In Spain they sound like th in “think”. Pick one and stay consistent. S is always a clean s, never z, even between vowels.",
    steps: ["Choose your accent: Latin American (s) or Spain (th).", "Use it for c before e/i and for z.", "Keep s as a crisp s: “casa” is not “kaza”."],
    mistake: "Voicing s as z between vowels (“casa”, “mesa”).",
    items: [[{ es: "cena", en: "dinner" }], [{ es: "zapato", en: "shoe" }], [{ es: "gracias", en: "thanks" }], [{ es: "cero", en: "zero" }], [{ es: "casa", en: "house" }], [{ es: "azúcar", en: "sugar" }]],
    sentences: [{ es: "Cenamos en casa, gracias.", en: "We eat dinner at home, thanks." }, { es: "Quiero azúcar y cereza.", en: "I want sugar and cherry." }, { es: "Los zapatos son de Zaragoza.", en: "The shoes are from Zaragoza." }],
  },
  {
    id: "chqu", title: "CH, QU and GU", short: "Real ch, silent u", level: "Next", check: "word",
    tip: "Ch is the same as English “chair”. In qu, the u is silent and the sound is k: “queso” is “KEH-so”. In gu before e or i, the u is silent and the sound is a hard g: “guerra”.",
    steps: ["Ch: say it as in “chip”.", "Qu: say k, skip the u.", "Gu + e/i: say g, skip the u. Write “gü” (güe) if the u is meant to be heard."],
    mistake: "Pronouncing the u in “queso” (“kway-so”) or “guitarra”.",
    items: [[{ es: "chico", en: "boy" }], [{ es: "noche", en: "night" }], [{ es: "queso", en: "cheese" }], [{ es: "quiero", en: "I want" }], [{ es: "guitarra", en: "guitar" }], [{ es: "guerra", en: "war" }]],
    sentences: [{ es: "El chico quiere queso.", en: "The boy wants cheese." }, { es: "Por la noche toco la guitarra.", en: "At night I play the guitar." }, { es: "¿Quién llega esta noche?", en: "Who arrives tonight?" }],
  },
  {
    id: "twisters", title: "Tongue twisters", short: "Put it all together", level: "Challenge", check: "phrase",
    tip: "Short twisters are the fastest way to build rhythm. Start slowly with the Slow button, then speed up. Getting the words right, even slowly, is a win.",
    steps: ["Listen slowly, twice.", "Say it slowly, getting every word right.", "Say it again a little faster. Don’t rush until it is easy."],
    mistake: "Going fast too early and losing the sounds.",
    items: [
      [{ es: "tres tristes tigres", en: "three sad tigers" }],
      [{ es: "pablito clavó un clavito", en: "little Pablo nailed a little nail" }],
      [{ es: "el perro de San Roque no tiene rabo", en: "San Roque’s dog has no tail" }],
      [{ es: "poco a poco", en: "little by little" }],
    ],
    sentences: [{ es: "tres tigres tragan trigo", en: "three tigers swallow wheat" }, { es: "erre con erre cigarro", en: "r with r cigar" }],
  },
];

export const wordsOf = (d: Drill) => d.items.flat();
