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
  { id: 2, title: "At the café", goal: "Order a drink and food, ask the price, and pay", example: "I'd like a coffee, please. How much is it? Can I pay by card?", canDo: "I can order a drink and food, ask the price, and pay at a café", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask where a place is, follow simple directions, take the bus or train", example: "Excuse me, where's the station? Turn left. It's five minutes on foot.", canDo: "I can ask where a place is and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Getting around review"], lessonsDone: 0, icon: "key" },
  { id: 4, title: "At the market", goal: "Buy fruit and vegetables, ask about prices and amounts, and finish your order", example: "Two kilos of tomatoes, please. How much are these?", canDo: "I can ask for food by amount, understand a price and finish an order", status: "locked", lessons: ["Buying food","Asking what they have","Prices and numbers","Finishing the order","Market review"], lessonsDone: 0, icon: "coffee" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and time, ask if someone is free, and make a plan to meet", example: "Are you free on Saturday? Let's meet at the park. See you at six!", canDo: "I can say the day and time, and I can arrange to meet", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
];
