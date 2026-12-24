import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Italian course: Italian for English speakers, level A1, the Italian of
 * Italy. It follows the outline in content/outlines/it.json. Units are added
 * with the content drafter (npm run content:draft -- --course it <n>),
 * reviewed by an Italian speaker, then applied. The course is offered to
 * learners once it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "it",
  language: "Italian",
  ownName: "Italiano",
  forSpeakers: "English",
  level: "A1",
  locale: "it-IT",
  htmlLang: "it",
  variety: "Italy",
  partner: "Giulia",
  partnerAbout: "29, from Bologna. She is a physiotherapist and lives with her cat, Pasta. She loves cooking with her grandmother, Sunday walks under the porticoes, cycling and old Italian films. Her brother lives in Milan",
  teach: {
    otherVariety: "Switzerland (Ticino)",
    informal: "tu",
    formal: "Lei",
    persons: ["io", "tu", "lui / lei", "noi", "voi", "loro"],
    articles: `"il tavolo", "la casa", "l'acqua", "lo zaino"`,
    articleWords: ["il", "lo", "la", "l", "i", "gli", "le", "un", "uno", "una"],
    cutOff: `"Sono di" or "Mi chiamo" with nothing after, "Vorrei" without what`,
    sameAsk: `for "is it far?", "È lontano?" counts`,
    structureSlip: `"Sono Etiopia" for "Di dove sei?" misses "di"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet people, say your name and where you are from, and ask how someone is", example: "Ciao! Mi chiamo Paolo. Sono di Londra.", canDo: "I can greet someone, say my name and where I am from, and ask how someone is", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Hello review"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un caffè, per favore. Il conto, per favore.", canDo: "I can order a drink and food, ask the price and pay", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask where places are, follow simple directions, say how you travel", example: "Scusi, dov'è la stazione? Sempre dritto.", canDo: "I can ask where a place is and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Getting around review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "At the market", goal: "Ask for food by amount, understand prices, finish your order", example: "Un chilo di mele, per favore. Quant'è in tutto?", canDo: "I can ask for food by amount, understand a price and finish an order", status: "locked", lessons: ["Buying food","Asking what they have","Prices and numbers","Finishing the order","Market review"], lessonsDone: 0, icon: "coffee" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and the time, and arrange to meet a friend", example: "Sei libero sabato? Ci vediamo alle sette.", canDo: "I can say the day and time, and I can arrange to meet", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the key and the wifi, and report a problem", example: "Ho una prenotazione. La doccia non funziona.", canDo: "I can check in, choose a room and report a problem at a hotel", status: "locked", lessons: ["At reception","Choosing a room","Keys, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 7, title: "My family", goal: "Talk about your family, say ages, introduce friends", example: "Ho due sorelle. Ho venticinque anni. Ti presento Anna.", canDo: "I can talk about my family, say ages and introduce friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 8, title: "Work and studies", goal: "Say what you do and where, and give your contact details", example: "Faccio il medico. Lavoro in un ospedale.", canDo: "I can say what I do and where, and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work and studies review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 9, title: "Describing people", goal: "Say what someone looks like, what they are like, and how they feel", example: "È alto e porta gli occhiali. È molto simpatico.", canDo: "I can say what someone looks like and is like, and how someone feels", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","Describing people review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 10, title: "My home", goal: "Describe your home, say where things are, ask about a rental", example: "Abito in un appartamento. Ho due camere. Quant'è l'affitto?", canDo: "I can describe my home, say where things are and ask about a rental", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","Home review"], lessonsDone: 0, icon: "key" },
  { id: 11, title: "My day", goal: "Talk about your daily routine, say how often, and say what you did yesterday", example: "Mi alzo alle sette. Ieri ho lavorato.", canDo: "I can talk about my daily routine, say how often, and say what I did yesterday", status: "locked", lessons: ["Mornings","Evenings and how often","First, then","Yesterday","My day review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 12, title: "Free time and likes", goal: "Say what you like and don't like, agree with a friend, and invite someone out", example: "Mi piace il cinema. Anche a me! Vuoi venire?", canDo: "I can say what I like, agree with a friend, and invite someone", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 13, title: "Weather, months and dates", goal: "Talk about the weather, the seasons and months, and say dates and birthdays", example: "Che tempo fa? Oggi fa bello. Il mio compleanno è il dodici marzo.", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Past weather","Weather and dates review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 14, title: "Shopping for clothes", goal: "Ask for clothes, colors and sizes, try things on and choose", example: "Ce l'ha in blu? Posso provarlo? Lo prendo.", canDo: "I can ask for a color and size, try things on and choose", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Clothes review"], lessonsDone: 0, icon: "chat" },
  { id: 15, title: "At the restaurant", goal: "Book a table, order a meal and ask for things", example: "Vorrei prenotare un tavolo. Per me, la pasta.", canDo: "I can book a table, order a meal and ask for things", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 16, title: "Health", goal: "Say what hurts, explain how you feel, and get help at a doctor's or pharmacy", example: "Ho mal di testa. Ha qualcosa per la tosse?", canDo: "I can say what hurts and get help at a doctor's or pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "What have you done? (level A2)", goal: "Say what you have done, what you haven't done yet, and share your news", example: "Ho già mangiato. Ho trovato una casa!", canDo: "I can say what I have done and share news", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Review: sharing news"], lessonsDone: 0, icon: "smalltalk" },
  { id: 18, title: "Plans and wishes", goal: "Talk about your plans and say what you would like to do one day", example: "Andrò al mare. Mi piacerebbe andare in Sicilia.", canDo: "I can talk about plans and say what I would like to do", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 19, title: "Last weekend", goal: "Say where you went, what you did and how it was", example: "Sabato scorso sono andato al mare. Mi sono divertito!", canDo: "I can say what I did and how it was", status: "locked", lessons: ["Where you went","Coming and staying","Your morning","When it happened","Weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 20, title: "Your last vacation", goal: "Tell the story of a trip and say what went wrong", example: "Sono andato in vacanza. Il primo giorno ho perso il treno, ma è stato bellissimo!", canDo: "I can tell the story of a trip and say what went wrong", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "When I was little", goal: "Talk about your childhood and compare then and now", example: "Da piccolo abitavo a Napoli. Adesso abito a Roma.", canDo: "I can describe my childhood and compare then and now", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and use the post office and bank", example: "Pronto? Sono Paolo. Posso lasciare un messaggio?", canDo: "I can make a call and leave a message, book an appointment, and use the post office and bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Phone and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 23, title: "Instructions and advice", goal: "Give directions to a friend, give polite instructions, give advice and follow a recipe", example: "Prendi la metro. Si accomodi. Dovresti riposare.", canDo: "I can give and follow directions, and I can give advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 24, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, and compare places", example: "Secondo me è buono. Roma è più grande di Firenze.", canDo: "I can give my opinion, agree and disagree, and compare", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "chat" },
  { id: 25, title: "Keep talking", goal: "Ask for help when you're stuck, describe a word you don't know, and keep the conversation going", example: "Può ripetere? È una cosa per aprire le bottiglie.", canDo: "I can keep a conversation going, even when I don't know a word", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Keep talking review"], lessonsDone: 0, icon: "chat" },
];
