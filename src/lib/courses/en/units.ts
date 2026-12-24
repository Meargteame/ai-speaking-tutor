import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The English course: American English for learners who speak Spanish, French,
 * Italian, German or Portuguese (Brazil), level A1, the English of the United
 * States. It follows the outline in content/outlines/en.json (25 units). Units
 * are added with the content drafter (npm run content:draft -- --course en <n>)
 * and reviewed by an English speaker. The course is offered to learners once it
 * has a unit.
 *
 * Unlike the other courses, English is taught in the learner's own language
 * (see content/outlines/base-language.md). Until the base-language layer is
 * applied, a phrase's `en` field holds a short plain-English gloss: `es` is the
 * phrase in the course's language, here English, and `en` is its meaning.
 */

export const meta: CourseMeta = {
  id: "en",
  language: "English",
  ownName: "English",
  forSpeakers: "Spanish, French, Italian, German and Portuguese",
  level: "A1",
  locale: "en-US",
  htmlLang: "en",
  variety: "the United States",
  partner: "Emma",
  partnerAbout: "28, from Denver, Colorado, now living in Chicago. She is a nurse and has a dog called Biscuit. She loves hiking, baking, baseball and road trips with friends. Her parents live in Colorado",
  teach: {
    otherVariety: "Britain",
    informal: "you",
    formal: "you (with Mr., Ms., sir, ma'am)",
    persons: ["I", "you", "he / she", "we", "you (plural)", "they"],
    articles: `"a table", "an apple", "the house", "some water"`,
    articleWords: ["a", "an", "the"],
    cutOff: `"I'm from" or "My name is" with nothing after, "I'd like" without what`,
    sameAsk: `for "is it far?", "Is it close?" counts`,
    structureSlip: `"I'm Ethiopia" for "Where are you from?" misses "from"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you're from, ask how someone is", example: "Hi, I'm Sam. I'm from Brazil. Nice to meet you!", canDo: "I can greet someone, say my name and where I'm from, and ask how someone is", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Introductions review"], lessonsDone: 0, icon: "chat" },
];
