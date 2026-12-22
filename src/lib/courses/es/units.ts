import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Spanish course: Spanish for English speakers, level A1, the Spanish of
 * Spain. Each unit has 4–5 lessons and ends with a checkpoint. Lesson content
 * lives in lessons.ts, checkpoints in checkpoints.ts.
 */

export const meta: CourseMeta = {
  id: "es",
  language: "Spanish",
  ownName: "Español",
  forSpeakers: "English",
  level: "A1",
  locale: "es-ES",
  htmlLang: "es",
  variety: "Spain",
  partner: "Lucía",
  partnerAbout: "29, from Madrid. She works in a bookshop and lives with her cat, Churro. She loves cooking, coffee with friends, walking in the park on Sundays and old films. She has a brother in Valencia",
  teach: {
    otherVariety: "Latin America",
    informal: "tú",
    formal: "usted",
    persons: ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"],
    articles: `"la mesa", "el tren"`,
    articleWords: ["el", "la", "los", "las", "un", "una", "unos", "unas"],
    cutOff: `"Soy de" or "Me llamo" with nothing after, "Quiero" without what`,
    sameAsk: `for "is it far?", "¿Está cerca?" counts`,
    structureSlip: `"Yo soy Etiopía" for "¿De dónde eres?" misses "de"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you are from", example: "Hola, me llamo Ana. Soy de Kenia.", canDo: "I can greet people and introduce myself", status: "current", lessons: ["Hello and goodbye", "Your name", "Where you are from", "How are you?"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un café, por favor. La cuenta, por favor.", canDo: "I can order at a café", status: "locked", lessons: ["Ordering a drink", "Ordering food", "Asking the price", "Paying", "Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask for and understand simple directions", example: "¿Dónde está la estación? A la derecha.", canDo: "I can ask for and follow directions", status: "locked", lessons: ["Places in town", "Left and right", "Asking the way", "Transport", "Directions review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "Shopping at the market", goal: "Buy fruit, bread and cheese, ask the price, finish your order", example: "Un kilo de tomates, por favor. Nada más, gracias.", canDo: "I can buy food at a market", status: "locked", lessons: ["Buying fruit","Asking what they have","Finishing your order","Market review"], lessonsDone: 0, icon: "chat" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and the time, and arrange to meet a friend", example: "¿Quedamos el sábado? Vale, perfecto.", canDo: "I can make a plan with a friend", status: "locked", lessons: ["Today and tomorrow","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the hotel, report a problem", example: "Tengo una reserva. ¿Hay wifi?", canDo: "I can check into a hotel", status: "locked", lessons: ["At reception","Choosing a room","Key, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 7, title: "My family", goal: "Talk about your family, say how old people are, and introduce your friends", example: "Tengo dos hermanos. Este es mi amigo Luis.", canDo: "I can talk about my family", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 8, title: "Work and studies", goal: "Say what you do and where, give your contact details, and describe your working day", example: "Soy profesora. Trabajo de lunes a viernes.", canDo: "I can talk about my work and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work review"], lessonsDone: 0, icon: "chat" },
  { id: 9, title: "Describing people", goal: "Say what people look like, what they are like and how they feel today", example: "Es alta y morena. Es muy simpática.", canDo: "I can describe people", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","People review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 10, title: "My home", goal: "Name the rooms, describe your home, say where things are, and ask about an apartment to rent", example: "Mi piso tiene dos dormitorios. Está en el centro.", canDo: "I can describe my home and ask about an apartment", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting an apartment","Home review"], lessonsDone: 0, icon: "key" },
  { id: 11, title: "My day", goal: "Talk about your morning and evening, say how often you do things, and put your day in order", example: "Me levanto a las siete. Después desayuno.", canDo: "I can talk about my daily routine", status: "locked", lessons: ["Mornings","Afternoons and evenings","How often","First, then","Day review"], lessonsDone: 0, icon: "chat" },
  { id: 12, title: "Free time and likes", goal: "Say what you like, agree and disagree, talk about your hobbies, and make plans", example: "Me gusta leer. ¿Y a ti?", canDo: "I can talk about what I like and make plans", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 13, title: "Weather, months and dates", goal: "Talk about the weather and the seasons, and say dates and birthdays", example: "Hoy hace mucho calor", canDo: "I can talk about the weather, months and dates", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Talking about the weather","Weather review"], lessonsDone: 0, icon: "plane" },
  { id: 14, title: "Shopping for clothes", goal: "Ask for clothes in your color and size, try them on, compare and choose", example: "¿Lo tiene en azul?", canDo: "I can shop for clothes", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Clothes review"], lessonsDone: 0, icon: "key" },
  { id: 15, title: "At the restaurant", goal: "Book a table, order from the menu, say what you can’t eat, and ask for things during the meal", example: "De primero, la sopa", canDo: "I can book a table and order a meal", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 16, title: "Health", goal: "Say what hurts and how you feel, and get help at the doctor’s and the pharmacy", example: "Me duele la cabeza", canDo: "I can explain how I feel at the doctor’s and the pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor’s","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "What have you done?", goal: "Say what you have done today, what you haven’t done yet, and what you have done in your life", example: "Hoy he trabajado mucho. ¿Y tú?", canDo: "I can talk about what I have done", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Perfect review"], lessonsDone: 0, icon: "chat" },
  { id: 18, title: "Plans and the future", goal: "Say what you are going to do and when, and what you would like to do", example: "La semana que viene voy a viajar.", canDo: "I can talk about my plans", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 19, title: "Last weekend", goal: "Say what you did yesterday and last weekend, where you went and how it was", example: "El sábado fui al cine. ¡Fue genial!", canDo: "I can say what I did last weekend", status: "locked", lessons: ["Yesterday","Where you went","How was it?","When it happened","Weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 20, title: "Your last vacation", goal: "Tell the story of a trip: where you went, what you did, what went wrong and how it was", example: "El verano pasado fui a Italia. ¡Fue un viaje increíble!", canDo: "I can tell the story of my last vacation", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "When I was little", goal: "Describe your childhood, how things used to be and what you used to do", example: "Cuando era pequeña, vivía en un pueblo.", canDo: "I can describe how things used to be", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What we used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and sort things out at the post office and the bank", example: "¿Diga? Quería pedir una cita.", canDo: "I can make phone calls, book appointments and run errands", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Calls and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 23, title: "Instructions and advice", goal: "Give a friend directions, follow polite instructions, give advice and explain a recipe", example: "Sigue todo recto y cruza la plaza", canDo: "I can give and follow instructions and advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 24, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, compare places and describe your town", example: "Tienes razón, estoy de acuerdo", canDo: "I can give my opinion and compare places", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 25, title: "Putting it all together", goal: "Say what is happening, describe a photo, talk about yourself and keep going when you are stuck", example: "En la foto hay una familia. Parecen contentos.", canDo: "I can talk about myself, describe a photo and do a role-play", status: "locked", lessons: ["What's happening","Describing a photo","Talking about yourself","When you're stuck","Final review"], lessonsDone: 0, icon: "chat" },
];
