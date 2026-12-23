import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The French course: French for English speakers, level A1, the French of
 * France (guides note what changes in Canada and Africa). It follows the
 * outline in content/outlines/fr.json. Units are added with the content drafter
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
  { id: 4, title: "At the market", goal: "Buy fruit, bread and cheese, understand bigger prices and finish your order", example: "Un kilo de pommes, s'il vous plaît. C'est tout, merci.", canDo: "I can buy food at a market", status: "locked", lessons: ["Buying food","Asking what they have","Numbers and prices","Finishing the order","Market review"], lessonsDone: 0, icon: "chat" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and the time, say what you're going to do, and arrange to meet a friend", example: "Tu es libre samedi? On se retrouve à sept heures.", canDo: "I can make a plan to meet a friend", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the hotel, report a problem", example: "J'ai une réservation. Où est l'ascenseur?", canDo: "I can check into a hotel and ask for help", status: "locked", lessons: ["At reception","Choosing a room","Keys, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 7, title: "My family", goal: "Talk about your family, say how old people are, and introduce your friends", example: "J'ai un frère et une sœur. Je te présente Léa.", canDo: "I can talk about my family and introduce my friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 8, title: "Work and studies", goal: "Say what you do and where, give your contact details, and describe your working day", example: "Je suis professeur. Je travaille dans un bureau.", canDo: "I can talk about my work and studies", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work review"], lessonsDone: 0, icon: "chat" },
  { id: 9, title: "Describing people", goal: "Say what people look like, what they are like and how they feel today", example: "Il est grand et très sympa. Elle est fatiguée aujourd'hui.", canDo: "I can describe people and say how they feel", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","People review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 10, title: "My home", goal: "Name the rooms, describe your home, say where things are, and ask about an apartment to rent", example: "J'habite dans un appartement. C'est combien, le loyer?", canDo: "I can talk about my home and ask about an apartment to rent", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","Home review"], lessonsDone: 0, icon: "key" },
  { id: 11, title: "My day", goal: "Talk about your day, say how often you do things, put it in order, and say what you did yesterday", example: "Je me lève à sept heures. Hier, j'ai travaillé.", canDo: "I can talk about my day and what I did yesterday", status: "locked", lessons: ["Mornings","Evenings and how often","First, then","Yesterday","Day review"], lessonsDone: 0, icon: "chat" },
  { id: 12, title: "Free time and likes", goal: "Say what you like, agree and disagree, talk about your hobbies, and make plans", example: "J'aime le cinéma. Moi aussi! Tu veux venir samedi?", canDo: "I can talk about what I like and invite a friend out", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 13, title: "Weather, months and dates", goal: "Talk about the weather and the seasons, say dates and birthdays, and say what the weather was like", example: "Il fait beau. Mon anniversaire, c'est le douze mars.", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Past weather","Weather review"], lessonsDone: 0, icon: "plane" },
  { id: 14, title: "Shopping for clothes", goal: "Ask for clothes in your color and size, try them on, compare and choose", example: "Je cherche une chemise. Vous l'avez en bleu?", canDo: "I can buy clothes in a shop", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Clothes review"], lessonsDone: 0, icon: "key" },
  { id: 15, title: "At the restaurant", goal: "Book a table, order from the menu, say what you can't eat, and ask for things during the meal", example: "Je voudrais réserver une table. Je ne mange pas de viande.", canDo: "I can book a table and order a meal at a restaurant", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 16, title: "Health", goal: "Say what hurts and how you feel, and get help at the doctor's and the pharmacy", example: "J'ai mal à la tête. Vous avez quelque chose pour la toux?", canDo: "I can say what hurts and get help at the doctor's and the pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "What have you done?", goal: "Say what you have done today, what you haven't done yet, and what you have done in your life", example: "J'ai travaillé. Je n'ai pas encore mangé.", canDo: "I can say what I have done today, what I haven't done yet, and what I have done in my life", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Past review"], lessonsDone: 0, icon: "chat" },
  { id: 18, title: "Plans and wishes", goal: "Say what you are going to do and when, and what you would like to do", example: "Je vais partir en vacances. J'aimerais aller au Canada.", canDo: "I can talk about my plans and my wishes", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 19, title: "Last weekend", goal: "Say what you did last weekend: where you went, when you came and went, and how your morning was", example: "Samedi dernier, je suis allé à la plage. Je me suis bien amusé!", canDo: "I can talk about what I did last weekend", status: "locked", lessons: ["Where you went","Coming and staying","Your morning","When it happened","Weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 20, title: "Your last vacation", goal: "Tell the story of a trip: where you went, what you did, what went wrong and how it was", example: "Je suis allé en Espagne. C'était magnifique!", canDo: "I can tell the story of a trip", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "When I was little", goal: "Describe your childhood, how things used to be and what you used to do", example: "Quand j'étais petit, j'habitais à Lyon. Je jouais au football.", canDo: "I can talk about my childhood and how things used to be", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and sort things out at the post office and the bank", example: "Allô, c'est Paul à l'appareil. Je voudrais prendre rendez-vous.", canDo: "I can make a phone call and run errands at the post office and the bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Calls and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 23, title: "Instructions and advice", goal: "Give a friend directions, follow polite instructions, give advice and explain a recipe", example: "Tourne à gauche. Tu devrais te reposer.", canDo: "I can give directions, advice and simple instructions", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 24, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, compare places and describe your town", example: "À mon avis, Lyon est moins cher que Paris. Qu'est-ce que tu en penses?", canDo: "I can give my opinion, agree or disagree, and describe my town", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 25, title: "Keep talking", goal: "Ask for help when you are stuck, describe what you can't name, buy time and say what you see", example: "C'est un truc pour ouvrir les bouteilles. Ça veut dire quoi?", canDo: "I can keep a conversation going when I don't know a word", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Final review"], lessonsDone: 0, icon: "chat" },
];
