import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Brazilian Portuguese course: Portuguese for English speakers, level A1,
 * the Portuguese of Brazil (guides note what changes in Portugal). It follows
 * the outline in content/outlines/pt-br.json (25 units). Units are added with
 * the content drafter (npm run content:draft -- --course pt-br <n>), reviewed
 * by a Brazilian speaker, then applied. The course is offered to learners once
 * it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "pt-br",
  language: "Portuguese (Brazil)",
  ownName: "Português do Brasil",
  forSpeakers: "English",
  level: "A1",
  locale: "pt-BR",
  htmlLang: "pt-BR",
  variety: "Brazil",
  partner: "Camila",
  partnerAbout: "27, from Belo Horizonte, now living in São Paulo. She is a graphic designer and has a cat called Pipoca. She loves going to the beach, cooking pão de queijo, samba and football with friends. Her parents live in Minas Gerais",
  teach: {
    otherVariety: "Portugal",
    informal: "você",
    formal: "o senhor / a senhora",
    persons: ["eu", "você", "ele / ela", "a gente / nós", "vocês", "eles / elas"],
    articles: `"o livro", "a casa", "um café", "uma água"`,
    articleWords: ["o", "a", "os", "as", "um", "uma", "uns", "umas"],
    cutOff: `"Eu sou de" or "Eu me chamo" with nothing after, "Queria" without what`,
    sameAsk: `for "is it far?", "É longe?" counts`,
    structureSlip: `"Eu sou Etiópia" for "De onde você é?" misses "sou de"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet people, say your name and where you are from, and ask how someone is", example: "Oi, eu me chamo Ana. Eu sou da Inglaterra.", canDo: "I can greet someone, say my name and where I am from, and ask how someone is", status: "current", lessons: ["Hello and goodbye","Your name","Where you are from","How are you?","Hello and introductions review"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Um café, por favor. A conta, por favor.", canDo: "I can order a drink and food, ask the price and pay", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask where a place is, follow simple directions, and say how you travel", example: "Com licença, onde fica a estação? Siga em frente.", canDo: "I can ask where a place is and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Getting around review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "At the market", goal: "Buy food by amount, ask what they have, understand prices, finish an order", example: "Um quilo de maçãs, por favor. Só isso, obrigada.", canDo: "I can ask for food by amount, understand a price and finish an order", status: "locked", lessons: ["Buying food","Asking what they have","Prices and numbers","Finishing the order","Market review"], lessonsDone: 0, icon: "coffee" },
  { id: 5, title: "Days, times and making plans", goal: "Say the day and the time, and arrange to meet a friend", example: "Você está livre amanhã? Vamos tomar um café às sete.", canDo: "I can say the day and time, and I can arrange to meet", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Making plans review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Checking into a hotel", goal: "Check in, choose a room, ask for the key and the wi-fi, and report a problem", example: "Tenho uma reserva. O chuveiro não funciona.", canDo: "I can check in, choose a room and report a problem", status: "locked", lessons: ["At reception","Choosing a room","Keys, wi-fi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 7, title: "My family", goal: "Talk about your family, say ages and introduce friends", example: "Esta é a minha mãe. Eu tenho trinta anos.", canDo: "I can talk about my family, say ages and introduce friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 8, title: "Work and studies", goal: "Say what you do and where, talk about your working day, and give your contact details", example: "Eu sou professora. Eu trabalho numa escola.", canDo: "I can say what I do and where, and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work and studies review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 9, title: "Describing people", goal: "Say what someone looks like, what they are like, and how they feel", example: "Ela é alta e simpática. Ele está cansado.", canDo: "I can say what someone looks like and is like, and how someone feels", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","Describing people review"], lessonsDone: 0, icon: "chat" },
  { id: 10, title: "My home", goal: "Describe your home, say where things are, ask about a rental", example: "Tem dois quartos. Quanto é o aluguel?", canDo: "I can describe my home, say where things are and ask about a rental", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","Home review"], lessonsDone: 0, icon: "key" },
  { id: 11, title: "My day", goal: "Talk about your daily routine and say how often", example: "Eu me levanto às sete. Às vezes eu vou à academia.", canDo: "I can talk about my daily routine and say how often", status: "locked", lessons: ["Mornings","Afternoons and evenings","How often","First, then","My day review"], lessonsDone: 0, icon: "chat" },
  { id: 12, title: "Free time and likes", goal: "Say what you like, agree with a friend, and invite someone out", example: "Eu gosto de música. Eu também! Quer ir ao cinema?", canDo: "I can say what I like, agree with someone, and invite them out", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 13, title: "Weather, months and dates", goal: "Talk about the weather, name the months and say dates and birthdays", example: "Faz calor. Meu aniversário é em março.", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Talking about the weather","Weather and dates review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 14, title: "Shopping for clothes", goal: "Ask for a color and size, try clothes on, and choose what to buy", example: "Tem em azul? Posso experimentar? Vou levar esta.", canDo: "I can ask for a color and size, try things on, and choose", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Clothes shop review"], lessonsDone: 0, icon: "chat" },
  { id: 15, title: "At the restaurant", goal: "Book a table, order a meal and ask for things", example: "Queria reservar uma mesa. Pode trazer a conta?", canDo: "I can book a table, order a meal and ask for things", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 16, title: "Health", goal: "Say what hurts, say how you feel, and get help at a doctor's or a pharmacy", example: "Estou com dor de cabeça. Tem algo para dor de cabeça?", canDo: "I can say what hurts and get help at a doctor's or a pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "What have you done?", goal: "Say what you did, what you have or haven't done yet, and share news", example: "Já almocei. Tenho uma notícia: consegui um emprego novo!", canDo: "I can say what I have done and share my news", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Review: what have you done?"], lessonsDone: 0, icon: "smalltalk" },
  { id: 18, title: "Plans and wishes", goal: "Talk about your plans and say what you would like to do", example: "Vou viajar em julho. Eu gostaria de ir à praia.", canDo: "I can talk about plans and say what I would like to do", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 19, title: "Last weekend", goal: "Say what you did, where you went and how it was", example: "No sábado eu fui à praia. Foi ótimo!", canDo: "I can say what I did and how it was", status: "locked", lessons: ["Yesterday","Where you went","How was it?","When it happened","Weekend review"], lessonsDone: 0, icon: "chat" },
  { id: 20, title: "Your last vacation", goal: "Tell the story of a trip and say what went wrong", example: "Eu viajei para Portugal. Perdi a mala!", canDo: "I can tell the story of a trip and say what went wrong", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 21, title: "When I was little", goal: "Describe your childhood and compare then and now", example: "Quando eu era pequena, eu morava numa cidade pequena. Agora eu moro em São Paulo.", canDo: "I can describe my childhood and compare then and now", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "chat" },
  { id: 22, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book an appointment, and use the post office and the bank", example: "Alô, aqui é a Ana Souza. Queria marcar uma consulta.", canDo: "I can make a call and leave a message, book an appointment, and use the post office and the bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Phone and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 23, title: "Instructions and advice", goal: "Give directions, polite instructions, advice and cooking steps", example: "Vire à esquerda. Você deveria dormir mais.", canDo: "I can give and follow directions, and I can give advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions review"], lessonsDone: 0, icon: "chat" },
  { id: 24, title: "Opinions and comparisons", goal: "Give your opinion, agree and disagree, and compare things", example: "O que você acha? Eu acho que é uma boa ideia. Concordo, é melhor.", canDo: "I can give my opinion, agree and disagree, and compare", status: "locked", lessons: ["What you think","Agreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "chat" },
  { id: 25, title: "Keep talking", goal: "Ask someone to repeat, describe a word you don't know, buy time, and say what is happening now", example: "Pode repetir, por favor? Não sei a palavra. Ele está correndo.", canDo: "I can ask for help when I'm stuck, describe what I cannot name, and keep a conversation going", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Keep talking review"], lessonsDone: 0, icon: "chat" },
];
