import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Japanese course: Japanese for English speakers, level A1, the Japanese
 * of Japan (standard, Tokyo). It follows the outline in content/outlines/ja.json
 * (32 units). Units are added with the content drafter (npm run content:draft
 * -- --course ja <n>), reviewed by a Japanese speaker, then applied. The course
 * is offered to learners once it has a unit, and until then it shows as
 * "coming soon".
 *
 * Phrases are written in romaji so that every exercise works on words; the
 * kana track (hiragana and katakana, beside the units) teaches reading, and
 * the learner can choose romaji, kana, or kanji with furigana.
 */

export const meta: CourseMeta = {
  id: "ja",
  language: "Japanese",
  ownName: "日本語",
  forSpeakers: "English",
  level: "A1",
  locale: "ja-JP",
  htmlLang: "ja",
  variety: "Japan",
  partner: "Mio",
  partnerAbout: "28, from Yokohama. She works at a small travel company and lives with her cat, Mochi. She loves ramen, hiking near Mount Takao, karaoke with friends and old Studio Ghibli films. Her younger brother lives in Osaka",
  teach: {
    otherVariety: "the Kansai way of talking (Osaka)",
    informal: "plain form (friends and family)",
    formal: "polite form (desu and masu)",
    persons: ["watashi", "anata", "kare / kanojo", "watashitachi", "anatatachi", "karera"],
    articles: `no articles: nouns stand alone, and the particles wa, ga, o, ni and de show their job ("neko", "hon", "mizu")`,
    articleWords: [],
    cutOff: `"Watashi wa" or "Namae wa" with nothing after, "Kōhii o" without what`,
    sameAsk: `for "is it far?", "Tōi desu ka" counts`,
    structureSlip: `"Watashi Igirisu desu" for "Dochira kara desu ka" misses the particle`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet people, say your name and where you are from, and ask how someone is", example: "Konnichiwa. Watashi wa Yui desu.", canDo: "I can greet someone, say my name and where I am from, and ask how someone is", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Introductions review"], lessonsDone: 0, icon: "smalltalk" },
];
