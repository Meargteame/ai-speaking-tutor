import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The French course: French for English speakers, level A1, the French of
 * France (guides note what changes in Canada and Africa). It mirrors the
 * Spanish course unit for unit. Units are added with the content drafter
 * (npm run content:draft -- --course fr <n>), reviewed by a French speaker,
 * then applied. The course is offered to learners once it has a unit.
 */

export const meta: CourseMeta = {
  id: "fr",
  language: "French",
  ownName: "Français",
  forSpeakers: "English",
  level: "A1",
  locale: "fr-FR",
  htmlLang: "fr",
  variety: "France",
  partner: "Camille",
  partnerAbout: "31, from Lyon. She is a nurse and lives with her dog, Biscotte. She loves the Sunday market, cycling by the river, baking bread and music. Her sister lives in Paris",
  teach: {
    otherVariety: "Canada (Québec)",
    informal: "tu",
    formal: "vous",
    persons: ["je", "tu", "il / elle / on", "nous", "vous", "ils / elles"],
    articles: `"la table", "le train", "l'eau"`,
    articleWords: ["le", "la", "les", "l", "un", "une", "des"],
    cutOff: `"Je viens de" or "Je m'appelle" with nothing after, "Je voudrais" without what`,
    sameAsk: `for "is it far?", "C'est près?" counts`,
    structureSlip: `"Je viens Éthiopie" for "Tu viens d'où?" misses "d'"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you are from", example: "Bonjour! Je m'appelle Paul. Je viens de Londres.", canDo: "I can greet someone and introduce myself", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Introductions review"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un café, s'il vous plaît. L'addition, s'il vous plaît.", canDo: "I can order at a café", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask for and understand simple directions", example: "Excusez-moi, où est la gare? Tournez à gauche.", canDo: "I can ask the way and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Directions review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "At the market", goal: "Buy fruit, bread and cheese, ask the price, finish your order", example: "Un kilo de pommes, s'il vous plaît. C'est tout, merci.", canDo: "I can buy food at a market", status: "locked", lessons: ["Buying fruit","Asking what they have","Finishing your order","Market review"], lessonsDone: 0, icon: "chat" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and the time, and arrange to meet a friend", example: "Tu es libre samedi? On se retrouve à sept heures.", canDo: "I can make a plan to meet a friend", status: "locked", lessons: ["Today and tomorrow","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the hotel, report a problem", example: "J'ai une réservation. Où est l'ascenseur?", canDo: "I can check into a hotel and ask for help", status: "locked", lessons: ["At reception","Choosing a room","Key, wifi and lift (elevator)","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
];
