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
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the hotel and report a problem", example: "I have a reservation. Is breakfast included?", canDo: "I can check in, choose a room and report a problem at a hotel", status: "locked", lessons: ["At reception","Choosing a room","Keys, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 7, title: "My family", goal: "Talk about your family, say ages, and introduce friends", example: "This is my sister. She's twenty-five.", canDo: "I can talk about my family, say ages and introduce friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 8, title: "Work and studies", goal: "Say what you do and where, talk about your working day, and give your contact details", example: "I'm a teacher. I work in a school. Here's my card.", canDo: "I can say what I do and where, and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work review"], lessonsDone: 0, icon: "chat" },
  { id: 9, title: "Describing people", goal: "Say what someone looks like, what they're like and how they feel", example: "She's tall and kind. He has blue eyes. I'm tired today.", canDo: "I can say what someone looks like and is like, and how someone feels", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","Describing people review"], lessonsDone: 0, icon: "chat" },
  { id: 10, title: "My home", goal: "Describe your home, say where things are, and ask about an apartment to rent", example: "There are two bedrooms. How much is the rent?", canDo: "I can describe my home, say where things are and ask about a rental", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","Home review"], lessonsDone: 0, icon: "key" },
  { id: 11, title: "My day", goal: "Talk about your daily routine and say how often you do things", example: "I get up at seven. I usually walk to work. First I have breakfast, then I go to work.", canDo: "I can talk about my daily routine and say how often I do things", status: "locked", lessons: ["Mornings","Afternoons and evenings","How often","First, then","My day: review"], lessonsDone: 0, icon: "chat" },
  { id: 12, title: "Free time and likes", goal: "Say what you like and can do, agree with someone, and invite a friend", example: "I like music. Me too! Would you like to come?", canDo: "I can say what I like, agree with someone and invite them out", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 13, title: "Weather, months and dates", goal: "Talk about the weather, months and seasons, and say dates and birthdays", example: "It's sunny today. My birthday is on March tenth.", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Talking about the weather","Weather and dates review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 14, title: "Shopping for clothes", goal: "Ask for a color and size, try clothes on, compare and buy", example: "Do you have this in black? Can I try it on? It's too small. I'll take it.", canDo: "I can ask for a color and size, try things on and choose", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Clothes review"], lessonsDone: 0, icon: "chat" },
  { id: 15, title: "At the restaurant", goal: "Book a table, order a meal, ask for things and pay", example: "I'd like to book a table for two. Could I have the soup?", canDo: "I can book a table, order a meal and ask for things at a restaurant", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 16, title: "Health", goal: "Say what hurts, explain how you feel, and get help at a doctor's or pharmacy", example: "I have a headache. Do you have something for a cold?", canDo: "I can say what hurts and get help at a doctor's or pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "What have you done?", goal: "Say what you have done today, talk about your experiences and share news", example: "I've had breakfast. Guess what! I've found a new job.", canDo: "I can say what I have done and share my news", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Review: what have you done?"], lessonsDone: 0, icon: "chat" },
  { id: 18, title: "Plans and wishes", goal: "Talk about your plans, say when, and say what you would like to do", example: "I'm going to travel next week. I'd like to see Paris.", canDo: "I can talk about plans and say what I would like to do", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans and wishes review"], lessonsDone: 0, icon: "plane" },
  { id: 19, title: "Last weekend", goal: "Say what you did, where you went and how it was", example: "What did you do last weekend? I went to the beach. It was great.", canDo: "I can say what I did and how it was", status: "locked", lessons: ["Yesterday","Where you went","How was it?","When it happened","Last weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 20, title: "Your last vacation", goal: "Tell the story of a trip and say what went wrong", example: "We went to Lisbon by plane. Then I lost my bag! In the end we had a great time.", canDo: "I can tell the story of a trip and say what went wrong", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "When I was little", goal: "Talk about your childhood and how life has changed", example: "I used to be shy. Now I love talking to people.", canDo: "I can describe my childhood and compare then and now", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and use the post office and bank", example: "Could I speak to Dr. Smith? I'd like to make an appointment.", canDo: "I can make a call and leave a message, book an appointment, and use the post office and bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Phone and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 23, title: "Instructions and advice", goal: "Give and follow directions and simple steps, and give a friend advice", example: "Go straight and turn left. If you're tired, go to bed.", canDo: "I can give and follow directions, and I can give advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 24, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, and compare places", example: "I think it's great. It's the best place in the city.", canDo: "I can give my opinion, agree and disagree, and compare places", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "chat" },
  { id: 25, title: "Keep talking", goal: "Ask for help, describe what you can't name, and keep a conversation going", example: "Sorry, I didn't catch that. Could you repeat that, please? It's a thing for cutting paper.", canDo: "I can ask for help when I'm stuck, describe what I can't name, and keep a conversation going", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Keep talking review"], lessonsDone: 0, icon: "chat" },
];
