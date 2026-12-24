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
  { id: 2, title: "At the café", goal: "Order a drink and food, ask the price, pay", example: "Koohii o kudasai. Kore wa ikura desu ka?", canDo: "I can order a drink and food, ask the price and pay", status: "locked", lessons: ["Ordering a drink","Ordering food","Asking the price","Paying","Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask where a place is and follow simple directions", example: "Sumimasen, eki wa doko desu ka? Ginkō no tonari desu.", canDo: "I can ask where a place is and follow simple directions", status: "locked", lessons: ["Places in town","Left and right","Asking the way","Transport","Getting around review"], lessonsDone: 0, icon: "plane" },
  { id: 4, title: "At the market", goal: "Buy fruit and vegetables, understand prices, and finish an order", example: "Ringo o onegaishimasu. Zenbu de ikura desu ka?", canDo: "I can ask for food at a market stall, understand a price and finish an order", status: "locked", lessons: ["Buying food","Asking what they have","Prices and numbers","Finishing the order","Market review"], lessonsDone: 0, icon: "coffee" },
  { id: 5, title: "Counting things", goal: "Say how many things or people you want", example: "Kippu o ichimai kudasai. Biiru o nihon kudasai.", canDo: "I can say how many things or people I need", status: "locked", lessons: ["Counting with -tsu","Flat things and long things","People","Counting at the shop","Counting review"], lessonsDone: 0, icon: "chat" },
  { id: 6, title: "Days, times and making plans", goal: "Say the day and the time, ask if someone is free, and arrange to meet", example: "Kyō wa Kin'yōbi desu. Eki de aimashō.", canDo: "I can say the day and time, and I can arrange to meet", status: "locked", lessons: ["Days","Telling the time","Are you free?","Making a plan","Plans review"], lessonsDone: 0, icon: "chat" },
  { id: 7, title: "Checking into a hotel", goal: "Check in, choose a room, ask about the key and wifi, and report a problem", example: "Chekku-in o onegaishimasu. Yoyaku shite imasu.", canDo: "I can check in, choose a room and report a problem at a hotel", status: "locked", lessons: ["At reception","Choosing a room","Keys, wifi and elevator","A problem in the room","Hotel review"], lessonsDone: 0, icon: "key" },
  { id: 8, title: "My family", goal: "Talk about your family, say ages and introduce friends", example: "Kazoku wa yonin desu. Nijuugosai desu.", canDo: "I can talk about my family, say ages and introduce friends", status: "locked", lessons: ["Your family","How old?","Partners and children","Friends","Family review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 9, title: "Work and studies", goal: "Say what you do and where, and swap contact details", example: "Kaishain desu. Ginkō de hataraite imasu.", canDo: "I can say what I do and where, and give my contact details", status: "locked", lessons: ["Jobs","Where you work and study","Contact details","Your working day","Work review"], lessonsDone: 0, icon: "chat" },
  { id: 10, title: "Describing people", goal: "Say what someone looks like, what they are like and how they feel", example: "Se ga takai desu. Totemo yasashii desu.", canDo: "I can say what someone looks like and is like, and how someone feels", status: "locked", lessons: ["Looks","Character","How someone feels","Asking about someone","Describing people review"], lessonsDone: 0, icon: "chat" },
  { id: 11, title: "My home", goal: "Describe your home, say where things are, ask about a rental", example: "Hiroi desu. Chinryō wa ikura desu ka?", canDo: "I can describe my home, say where things are and ask about a rental", status: "locked", lessons: ["Rooms","What it is like","Where things are","Renting","My home review"], lessonsDone: 0, icon: "key" },
  { id: 12, title: "What is where", goal: "Say what is in a room and where things are", example: "Heya ni neko ga imasu. Saifu wa tsukue no ue ni arimasu.", canDo: "I can say what is in a room and where things are", status: "locked", lessons: ["Things in a room","People and animals","Position words","Finding it","What is where review"], lessonsDone: 0, icon: "key" },
  { id: 13, title: "My day", goal: "Talk about your daily routine and say how often you do things", example: "Rokuji ni okimasu. Tokidoki terebi o mimasu.", canDo: "I can talk about my daily routine and say how often I do things", status: "locked", lessons: ["Mornings","Afternoons and evenings","How often","First, then","My day review"], lessonsDone: 0, icon: "chat" },
  { id: 14, title: "Free time and likes", goal: "Say what you like, agree, talk about hobbies and invite someone", example: "Ongaku ga suki desu. Issho ni eiga o mimasen ka?", canDo: "I can say what I like, agree with someone and invite them to do something", status: "locked", lessons: ["What you like","Me too, me neither","Hobbies","Invitations","Free time review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 15, title: "Weather, months and dates", goal: "Talk about the weather, the seasons, dates and birthdays", example: "Kyō wa hare desu. Tanjōbi wa itsu desu ka?", canDo: "I can talk about the weather and say dates and birthdays", status: "locked", lessons: ["The weather","Seasons and months","Dates and birthdays","Talking about the weather","Weather and dates review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 16, title: "Asking and doing", goal: "Ask people to do things, ask for help, and say what you are doing now", example: "Chotto matte kudasai. Nani o shite imasu ka?", canDo: "I can ask someone for help and say what I am doing", status: "locked", lessons: ["Please do it","Please show me, please tell me","What are you doing?","Asking for help","Asking and doing review"], lessonsDone: 0, icon: "chat" },
  { id: 17, title: "Shopping for clothes", goal: "Ask for a color and size, try clothes on, choose and pay", example: "Kite mite mo ii desu ka? Kore ni shimasu.", canDo: "I can ask for a color and size, try things on and choose", status: "locked", lessons: ["Clothes","Colors and sizes","Trying it on","Choosing","Shopping review"], lessonsDone: 0, icon: "chat" },
  { id: 18, title: "At the restaurant", goal: "Book a table, order a meal and ask for things", example: "Yoyaku o onegaishimasu. Sore ni shimasu.", canDo: "I can book a table, order a meal and ask for things", status: "locked", lessons: ["Booking a table","The menu","Ordering","During the meal","Restaurant review"], lessonsDone: 0, icon: "coffee" },
  { id: 19, title: "Health", goal: "Say what hurts and how you feel, and get help at a doctor's or pharmacy", example: "Atama ga itai n desu. Kusuri o kudasai.", canDo: "I can say what hurts and get help at a doctor's or pharmacy", status: "locked", lessons: ["Where it hurts","How you feel","At the doctor's","At the pharmacy","Health review"], lessonsDone: 0, icon: "chat" },
  { id: 20, title: "May I?", goal: "Ask if you may do something, say yes or no, and read simple signs", example: "Haitte mo ii desu ka? Dōzo haitte kudasai.", canDo: "I can ask if I may do something and understand yes or no", status: "locked", lessons: ["Asking permission","You may","You must not","Rules and signs","May I? review"], lessonsDone: 0, icon: "key" },
  { id: 21, title: "What have you done?", goal: "Say what you did, what you have and haven't done yet, and share news", example: "Mō tabemashita. Nihon ni itta koto ga arimasu.", canDo: "I can say what I have done and share news", status: "locked", lessons: ["Today","Already, not yet","Experiences","News","Review: what have you done?"], lessonsDone: 0, icon: "smalltalk" },
  { id: 22, title: "Plans and wishes", goal: "Talk about your plans, say when you will do them, and say what you want to do", example: "Raishuu Kyōto e iku tsumori desu. Onsen ni hairitai desu.", canDo: "I can talk about plans and say what I would like to do", status: "locked", lessons: ["Going to","When","Wishes","A trip ahead","Plans review"], lessonsDone: 0, icon: "plane" },
  { id: 23, title: "Talking like friends", goal: "Chat with friends in plain forms, and know when to stay polite", example: "Iku? Un, iku. Tameguchi de ii yo.", canDo: "I can chat casually with a friend and know when to stay polite", status: "locked", lessons: ["Plain present","Questions with friends","Short replies","Friends or polite?","Friends review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 24, title: "Last weekend", goal: "Tell a friend what you did and how it was, in casual speech", example: "Kinō nani shita? Shibuya ni itta. Tanoshikatta!", canDo: "I can say what I did and how it was", status: "locked", lessons: ["Yesterday","Where you went","How was it?","When it happened","Weekend review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 25, title: "Your last vacation", goal: "Tell the story of a trip, step by step, and say what went wrong", example: "Okinawa e ikimashita. Mazu, Naha ni tsukimashita. Tanoshikatta desu.", canDo: "I can tell the story of a trip and say what went wrong", status: "locked", lessons: ["Where and how","What you did","Things that went wrong","Telling the story","Vacation review"], lessonsDone: 0, icon: "plane" },
  { id: 26, title: "When I was little", goal: "Describe your childhood and compare then and now", example: "Kodomo no toki wa Oosaka ni sunde imashita. Mukashi wa yoku asobimashita.", canDo: "I can describe my childhood and compare then and now", status: "locked", lessons: ["Childhood","Then and now","Describing the past","What you used to do","Childhood review"], lessonsDone: 0, icon: "smalltalk" },
  { id: 27, title: "Phone calls and errands", goal: "Make a phone call, leave a message, book or move an appointment, and get help at the post office and the bank", example: "Moshi moshi, Tanaka desu. Kōkuubin de onegaishimasu.", canDo: "I can make a call and leave a message, book an appointment, and use the post office and bank", status: "locked", lessons: ["On the phone","Messages","Appointments","Post office and bank","Phone and errands review"], lessonsDone: 0, icon: "chat" },
  { id: 28, title: "Giving and receiving", goal: "Talk about gifts you give and get, and thank people for favors", example: "Tomodachi ni purezento o agemashita. Tetsudatte kurete arigatō.", canDo: "I can talk about gifts and favors and say thank you for them", status: "locked", lessons: ["Giving","Receiving","Someone gives to me","Thanking for a favor","Giving and receiving review"], lessonsDone: 0, icon: "chat" },
  { id: 29, title: "Instructions and advice", goal: "Give directions, explain a recipe, ask people to do or not do things, and give friendly advice", example: "Mazu massugu itte kudasai. Hayaku neta hō ga ii desu yo.", canDo: "I can give and follow directions, and I can give advice", status: "locked", lessons: ["Directions for a friend","Polite instructions","Advice","Cooking","Instructions and advice review"], lessonsDone: 0, icon: "chat" },
  { id: 30, title: "Opinions and comparisons", goal: "Say what you think, agree and disagree, and compare two things", example: "Ii to omoimasu. Basu yori densha no hō ga hayai desu.", canDo: "I can give my opinion, agree and disagree, and compare two things", status: "locked", lessons: ["What you think","Agreeing and disagreeing","Comparing","Your town","Opinions review"], lessonsDone: 0, icon: "chat" },
  { id: 31, title: "Can and because", goal: "Say what you can and can't do, and give reasons", example: "Nihongo ga hanasemasu. Isogashii kara ikimasen.", canDo: "I can say what I can and can't do, and explain why", status: "locked", lessons: ["What you can do","Can you?","Because","Reasons and plans","Can and because review"], lessonsDone: 0, icon: "chat" },
  { id: 32, title: "Keep talking", goal: "Ask for help when you are stuck, talk around a word you don't know, and keep a conversation going", example: "Mō ichido onegaishimasu. Eigo de nan desu ka?", canDo: "I can ask for help when stuck, describe what I cannot name and keep a conversation going", status: "locked", lessons: ["Ask again","Around the word","Buying time","Describing what you see","Keep talking review"], lessonsDone: 0, icon: "chat" },
];
