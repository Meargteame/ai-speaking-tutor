import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The German course: German for English speakers, level A1, the German of
 * Germany (guides note what changes in Austria and Switzerland). It follows
 * the outline in content/outlines/de.json (29 units: 4 of them German-only).
 * Units are added with the content drafter (npm run content:draft -- --course
 * de <n>), reviewed by a German speaker, then applied. The course is offered
 * to learners once it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "de",
  language: "German",
  ownName: "Deutsch",
  forSpeakers: "English",
  level: "A1",
  locale: "de-DE",
  htmlLang: "de",
  variety: "Germany",
  partner: "Lena",
  partnerAbout: "28, from Hamburg. She is a nurse and lives with her dog, Brezel. She loves cycling along the Elbe, baking on Sundays, board games and live music. Her brother lives in Munich",
  teach: {
    otherVariety: "Austria and Switzerland",
    informal: "du",
    formal: "Sie",
    persons: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"],
    articles: `"der Tisch", "die Tür", "das Haus"`,
    articleWords: ["der", "die", "das", "den", "dem", "ein", "eine", "einen", "einem", "einer"],
    cutOff: `"Ich komme aus" or "Ich heiße" with nothing after, "Ich möchte" without what`,
    sameAsk: `for "is it far?", "Ist es weit?" counts`,
    structureSlip: `"Ich bin Äthiopien" for "Woher kommst du?" misses "komme aus"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet people, say your name and where you are from, and ask how someone is", example: "Hallo! Ich heiße Anna. Ich komme aus England.", canDo: "I can greet someone, say my name and where I am from, and ask how someone is", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Hello review"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order a drink and food, ask the price, pay", example: "Ein Kaffee, bitte. Die Rechnung, bitte.", canDo: "I can order a drink and food, ask the price and pay", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask where places are, ask the way, and follow simple directions", example: "Wo ist der Bahnhof? Gehen Sie geradeaus.", canDo: "I can ask where a place is and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Getting around review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "At the market", goal: "Buy food by amount, ask the price, finish an order", example: "Ein Kilo Äpfel, bitte. Was kosten die Äpfel?", canDo: "I can ask for food by amount, understand a price and finish an order", status: "locked", lessons: ["Buying food","Asking what they have","Prices and numbers","Finishing the order","Market review"], lessonsDone: 0, icon: "coffee" },
  { id: 5, title: "At the restaurant", goal: "Get a table, order a meal, enjoy it and pay", example: "Einen Tisch für zwei, bitte. Ich nehme den Salat.", canDo: "I can get a table and order a full meal at a restaurant", status: "locked", lessons: ["Getting a table","Ordering","Choosing and asking","Enjoying the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 6, title: "Days, times and making plans", goal: "Say the day and the time, and arrange to meet a friend", example: "Hast du morgen Zeit? Um sieben Uhr? Bis dann!", canDo: "I can say the day and time, and I can arrange to meet", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 7, title: "Checking into a hotel", goal: "Check in, choose a room and report a problem", example: "Ich habe ein Zimmer reserviert. Die Heizung funktioniert nicht.", canDo: "I can check in, choose a room and report a problem", status: "locked", lessons: ["At reception","Choosing a room","Keys, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 8, title: "My family", goal: "Talk about your family, say ages and introduce friends", example: "Das ist meine Mutter. Ich habe einen Bruder.", canDo: "I can talk about my family, say ages and introduce friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "chat" },
  { id: 9, title: "Work and studies", goal: "Say what you do and where, and give your contact details", example: "Ich bin Ingenieurin. Ich arbeite in einem Büro.", canDo: "I can say what I do and where, and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 10, title: "Describing people", goal: "Say what someone looks like, what they are like and how they feel", example: "Er ist groß. Sie ist sehr nett.", canDo: "I can say what someone looks like and is like, and how someone feels", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","Describing people review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 11, title: "My home", goal: "Describe your home, say where things are, and ask about an apartment to rent", example: "Es gibt zwei Zimmer. Wie hoch ist die Miete?", canDo: "I can describe my home, say where things are and ask about a rental", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","Home review"], lessonsDone: 0, icon: "key" },
  { id: 12, title: "Where is it?", goal: "Say where things and people are, and ask where something is", example: "Das Buch ist auf dem Tisch. Wo ist mein Handy?", canDo: "I can say where things and people are", status: "locked", lessons: ["In and on","Next to and at","Asking where","Places in town","Where is it? Review"], lessonsDone: 0, icon: "key" },
  { id: 13, title: "My day", goal: "Talk about your daily routine and say how often you do things", example: "Ich stehe um sieben auf. Manchmal gehe ich ins Fitnessstudio.", canDo: "I can talk about my daily routine and say how often I do things", status: "locked", lessons: ["Mornings","Afternoons and evenings","How often","First, then","My day review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 14, title: "Free time and likes", goal: "Say what you like, agree with a friend, and invite someone out", example: "Ich höre gern Musik. Hast du Lust, ins Kino zu gehen?", canDo: "I can say what I like, agree with someone, and invite a friend", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 15, title: "Weather, months and dates", goal: "Talk about the weather and the seasons, say dates and birthdays", example: "Es regnet. Ich habe am dritten Juni Geburtstag.", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Talking about the weather","Weather and dates review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 16, title: "Shopping for clothes", goal: "Ask for a color and size, try things on, and choose", example: "Haben Sie das in Blau? Ich nehme die Jacke.", canDo: "I can ask for a color and size, try things on and choose", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Shopping review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "At the restaurant", goal: "Book a table, order a meal and ask for things politely", example: "Ich hätte gern das Schnitzel. Könnten Sie mir bitte Brot bringen?", canDo: "I can book a table, order a meal and ask for things", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 18, title: "Health", goal: "Say what hurts and get help at a doctor's or pharmacy", example: "Mein Kopf tut weh. Haben Sie etwas gegen Kopfschmerzen?", canDo: "I can say what hurts and get help at a doctor's or pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 19, title: "What have you done?", goal: "Say what you have done today, what you have already done or not yet, and share news", example: "Ich habe heute Morgen Sport gemacht. Ich habe eine neue Arbeit gefunden.", canDo: "I can say what I have done and share news", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Review: what have you done?"], lessonsDone: 0, icon: "smalltalk" },
  { id: 20, title: "Plans and wishes", goal: "Talk about your plans and say what you would like to do", example: "Morgen fahre ich nach Hamburg. Ich möchte mehr reisen.", canDo: "I can talk about plans and say what I would like to do", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "Last weekend", goal: "Say what you did last weekend and how it was", example: "Ich habe lange geschlafen. Es war richtig schön.", canDo: "I can say what I did and how it was", status: "locked", lessons: ["Yesterday","Where you went","How was it?","When it happened","Weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Where did you go?", goal: "Say where you went, how you got there and when you came back", example: "Ich bin nach Berlin gefahren. Ich bin mit dem Zug gefahren.", canDo: "I can say where I went and how I got there", status: "locked", lessons: ["Went somewhere","How you got there","Staying and coming back","Where did you go?","Review: where did you go?"], lessonsDone: 0, icon: "plane" },
  { id: 23, title: "Your last vacation", goal: "Tell the story of a trip and say what went wrong", example: "Wir sind nach Spanien geflogen. Leider hat es geregnet.", canDo: "I can tell the story of a trip and say what went wrong", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 24, title: "When I was little", goal: "Describe your childhood and compare then and now", example: "Als Kind war ich sehr schüchtern. Früher war alles ruhiger.", canDo: "I can describe my childhood and compare then and now", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 25, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and get things done at the post office and bank", example: "Kann ich bitte mit Frau Becker sprechen? Ich hätte gern einen Termin.", canDo: "I can make a call and leave a message, book an appointment, and use the post office and bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Phone and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 26, title: "Instructions and advice", goal: "Give and follow directions, give advice, and follow a recipe", example: "Geh geradeaus und dann links. Du solltest mehr schlafen.", canDo: "I can give and follow directions, and I can give advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 27, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, and compare things", example: "Ich finde den Film super. Ich gehe lieber ins Café.", canDo: "I can give my opinion, agree and disagree, and compare", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "chat" },
  { id: 28, title: "Because and that", goal: "Give reasons, and say what you think, hope and know", example: "Ich bleibe zu Hause, weil ich müde bin. Ich glaube, dass es morgen regnet.", canDo: "I can explain my reasons and say what I think", status: "locked", lessons: ["Because","Because, in the past","I think that","Saying what you know","Because and that review"], lessonsDone: 0, icon: "chat" },
  { id: 29, title: "Keep talking", goal: "Ask for help when you are stuck, describe words you don't know, and keep a conversation going", example: "Können Sie das bitte wiederholen? Das ist ein Ding zum Flaschenöffnen.", canDo: "I can ask for help when stuck, describe what I cannot name, and keep a conversation going", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Keep talking review"], lessonsDone: 0, icon: "chat" },
];
