import type { Ask, LangRules, LessonDef, Phrase } from "@/lib/course/types";

/*
 * The Japanese lessons, in the same shape as the other courses: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Phrases are written in house romaji: modified
 * Hepburn, a space between words, particles as pronounced (wa, e, o), ō for a
 * long o written おう and every other long vowel doubled (koohii, okaasan).
 * The recordings are made from the kana, so the voice reads them correctly.
 */

const p = (es: string, en: string): Phrase => ({ es, en });

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
  1: [
    {
  q: "Konnichiwa!",
  en: "Hello!",
  accept: ["konnichiwa", "konnichiha", "ohayou gozaimasu", "ohayou", "konbanwa", "konbanha"],
  hint: "Konnichiwa.",
  tip: "Greet Maya back: “Konnichiwa”, or “Ohayō gozaimasu” in the morning.",
  reply: "Konnichiwa!",
  replyEn: "Hello!",
},
    {
  q: "Hajimemashite. Maya desu. Onamae wa nan desu ka?",
  en: "Nice to meet you. I'm Maya. What's your name?",
  accept: ["watashi wa _ desu", "watashi no namae wa _ desu", "namae wa _ desu", "_ desu", "hajimemashite _ desu"],
  hint: "Hajimemashite. Watashi wa … desu.",
  tip: "Say your name: “Watashi wa … desu” or just “… desu”.",
  reply: "Yoroshiku onegaishimasu!",
  replyEn: "Pleased to meet you!",
},
    {
  q: "Shusshin wa doko desu ka?",
  en: "Where are you from?",
  accept: ["shusshin wa _ desu", "watashi wa _ desu", "_ desu", "_ jin desu"],
  hint: "Shusshin wa … desu.",
  tip: "Say your city or country: “Shusshin wa … desu”. For example Burajiru (Brazil), Mekishiko (Mexico), Indoneshia (Indonesia) or Betonamu (Vietnam).",
  reply: "Sō desu ka!",
  replyEn: "Oh, really!",
},
    {
  q: "Ogenki desu ka?",
  en: "How are you?",
  accept: ["genki desu", "hai genki desu", "genki", "maa maa desu", "maa maa"],
  hint: "Hai, genki desu.",
  tip: "Say how you are: “Hai, genki desu” or “Maa maa desu”.",
  reply: "Sō desu ka.",
  replyEn: "I see.",
},
    {
  q: "Konnichiwa! Onamae wa nan desu ka?",
  en: "Hello! What's your name?",
  accept: ["watashi wa _ desu", "watashi no namae wa _ desu", "namae wa _ desu", "_ desu", "konnichiwa _ desu"],
  hint: "Konnichiwa. Watashi wa … desu.",
  tip: "Greet Maya and say your name: “Watashi wa … desu”.",
  reply: "Hajimemashite. Yoroshiku onegaishimasu!",
  replyEn: "Nice to meet you. Pleased to meet you!",
},
  ],
};

export const defs: Record<number, LessonDef[]> = {
  1: [
    {
  speak: p("Ohayō gozaimasu.", "Good morning (polite)"),
  tip: "Hold the long o in the middle: oh-hah-yoh-oh, then go-zai-mass. Keep every syllable even. The last u in “masu” is almost silent, so it sounds like “mass”. Hear it slowly, then try again.",
  phrases: [p("Konnichiwa.", "Hello"), p("Ohayō gozaimasu.", "Good morning (polite)"), p("Konbanwa.", "Good evening"), p("Sayōnara.", "Goodbye"), p("Oyasumi nasai.", "Good night"), p("Dewa, mata.", "See you later")],
},
    {
  speak: p("Yoroshiku onegaishimasu.", "Pleased to meet you (polite)"),
  tip: "The Japanese r is a quick tap of the tongue, like the tt in “butter” said fast: yoh-roh-shee-koo oh-neh-gai-shee-mass. Hear it slowly, then try again.",
  phrases: [p("Hajimemashite.", "Nice to meet you (said when you first meet)"), p("Watashi wa Yui desu.", "I'm Yui"), p("Watashi no namae wa Yui desu.", "My name is Yui"), p("Onamae wa nan desu ka?", "What's your name? (polite)"), p("Tanaka-san desu ka?", "Are you Mr. Tanaka? / Are you Ms. Tanaka?"), p("Yoroshiku onegaishimasu.", "Pleased to meet you (polite)")],
},
    {
  speak: p("Shusshin wa Rondon desu.", "I'm from London"),
  tip: "The double s in “shusshin” is held for a short beat: shoos-sheen. And “desu” sounds like “dess”. Hear it slowly, then try again.",
  phrases: [p("Watashi wa Igirisujin desu.", "I'm British"), p("Anata wa Amerikajin desu ka?", "Are you American?"), p("Shusshin wa doko desu ka?", "Where are you from?"), p("Shusshin wa Rondon desu.", "I'm from London"), p("Hai, sō desu.", "Yes, that's right"), p("Iie, chigaimasu.", "No, that's not right")],
},
    {
  speak: p("Hai, genki desu.", "Yes, I'm fine"),
  tip: "Say “hai” like the English “hi”, and “genki” with a hard g, as in “get”: hai, gen-kee dess. Keep the syllables even. Hear it slowly, then try again.",
  phrases: [p("Ogenki desu ka?", "How are you? (polite)"), p("Hai, genki desu.", "Yes, I'm fine"), p("Maa maa desu.", "I'm so-so"), p("Tanaka-san wa?", "And you, Mr. Tanaka? / And you, Ms. Tanaka?"), p("Arigatō gozaimasu.", "Thank you (polite)"), p("Sumimasen.", "Excuse me / Sorry")],
},
    {
  speak: p("Watashi wa Yui desu.", "I'm Yui"),
  tip: "Keep every syllable short and even: wah-tah-shee wah yoo-ee dess. Do not push one syllable harder than the others. Hear it slowly, then try again.",
  phrases: [p("Konnichiwa.", "Hello"), p("Watashi wa Yui desu.", "I'm Yui"), p("Onamae wa nan desu ka?", "What's your name? (polite)"), p("Shusshin wa Rondon desu.", "I'm from London"), p("Ogenki desu ka?", "How are you? (polite)"), p("Yoroshiku onegaishimasu.", "Pleased to meet you (polite)")],
},
  ],
};

const twins: [string, string][] = [["Hajimemashite.", "Yoroshiku onegaishimasu."], ["Sayōnara.", "Dewa, mata."]];
const alsoRight: Record<string, string[]> = {
  "Hai, sō desu.": ["Ee"],
  "Hai, genki desu.": ["Ee"],
};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "to",
  // As the grader compares them: lowercase, long ō read as "ou", apostrophes read as spaces. Particles and words that cannot end a sentence.
  dangling: ["wa", "ga", "o", "ni", "de", "no", "to", "e", "mo", "kara", "made", "yori", "watashi", "namae", "onegai"],
};
