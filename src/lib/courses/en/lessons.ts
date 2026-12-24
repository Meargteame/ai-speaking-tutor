import type { Ask, LangRules, LessonDef, Phrase } from "@/lib/course/types";

/*
 * The English lessons, in the same shape as the other courses: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Written in American English: color, center, and
 * the American word (apartment, elevator, check, vacation).
 */

const p = (es: string, en: string): Phrase => ({ es, en });

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
  1: [
    {
  q: "Hi! Good morning!",
  en: "Maya greets you",
  accept: ["hello", "hi", "hey", "good morning", "hello _", "hi _", "good morning _", "hello good morning", "hi good morning", "hi how are you", "hello how are you", "good morning how are you", "morning", "good morning maya"],
  hint: "Good morning!",
  tip: "Greet Maya: “Hello”, “Hi” or “Good morning”.",
  reply: "Hi! Welcome to Talkly.",
  replyEn: "Maya says hello and welcomes you",
},
    {
  q: "Hi, I'm Maya. What's your name?",
  en: "Maya tells you her name and asks yours",
  accept: ["im _", "i am _", "my name is _", "my names _", "_", "_ _", "hi im _", "hello im _", "hi i am _", "hello i am _", "hi my name is _", "hello my name is _", "im _ nice to meet you", "i am _ nice to meet you", "my name is _ nice to meet you", "_ nice to meet you", "i m _", "my name s _", "hi i m _", "hello i m _", "i m _ nice to meet you"],
  hint: "I'm …",
  tip: "Say your name: “I'm …” or “My name is …”.",
  reply: "Nice to meet you!",
  replyEn: "Maya is happy to meet you",
},
    {
  q: "Where are you from?",
  en: "Maya asks your country",
  accept: ["im from _", "i am from _", "im from _ _", "i am from _ _", "from _", "from _ _", "_", "_ _", "im from _ and you", "i am from _ and you", "im from _ _ and you", "i am from _ _ and you", "i live in _", "i live in _ _", "im from _ i live in _", "i am from _ i live in _", "i m from _", "i m from _ _", "i m from _ and you", "i m from _ _ and you", "i m from _ i live in _"],
  hint: "I'm from …",
  tip: "Say your country: “I'm from …”.",
  reply: "Oh, nice! I'm from Chicago.",
  replyEn: "Maya likes your answer and says she's from Chicago",
},
    {
  q: "How are you today?",
  en: "Maya asks how you feel",
  accept: ["im fine", "i am fine", "im fine thanks", "i am fine thanks", "im fine thank you", "i am fine thank you", "fine", "fine thanks", "fine thank you", "im good", "i am good", "im good thanks", "i am good thanks", "good", "good thanks", "not bad", "im tired", "i am tired", "tired", "im ok", "i am ok", "ok", "fine and you", "good and you", "not bad and you", "im fine and you", "im fine thanks and you", "i am fine thanks and you", "im good thanks and you", "im tired and you", "i am tired and you", "well", "im well", "great", "im great", "okay", "im okay", "all right", "alright", "im all right", "i m fine", "i m fine thanks", "i m fine thank you", "i m good", "i m good thanks", "i m tired", "i m ok", "i m fine and you", "i m fine thanks and you", "i m good thanks and you", "i m tired and you", "i m well", "i m great", "i m okay", "i m all right"],
  hint: "I'm fine, thanks. And you?",
  tip: "Say how you feel: “I'm fine, thanks”, “Not bad” or “I'm tired”.",
  reply: "I'm good, thanks!",
  replyEn: "Maya says she's good too",
},
    {
  q: "Hi! I'm Maya. What's your name, and where are you from?",
  en: "Maya asks your name and your country",
  accept: ["im _ im from _", "i am _ i am from _", "im _ and im from _", "i am _ and i am from _", "im _ from _", "i am _ from _", "im _ im from _ _", "i am _ i am from _ _", "my name is _ im from _", "my name is _ i am from _", "my name is _ and im from _", "hi im _ im from _", "hello im _ im from _", "hi i am _ i am from _", "hello i am _ i am from _", "hi my name is _ im from _", "hello my name is _ im from _", "_ from _", "_ _", "im _ im from _ nice to meet you", "hi im _ im from _ nice to meet you", "i m _ i m from _", "i m _ and i m from _", "i m _ from _", "i m _ i m from _ _", "my name is _ i m from _", "my name is _ and i m from _", "hi i m _ i m from _", "hello i m _ i m from _", "hi my name is _ i m from _", "hello my name is _ i m from _", "i m _ i m from _ nice to meet you", "hi i m _ i m from _ nice to meet you"],
  hint: "Hi, I'm … I'm from …",
  tip: "Say your name and your country: “I'm … I'm from …”.",
  reply: "Nice to meet you!",
  replyEn: "Maya is happy to meet you",
},
  ],
  2: [
    {
  q: "Hi! What can I get you?",
  en: "Hi! What would you like to drink?",
  accept: ["coffee", "tea", "water", "juice", "orange juice", "a coffee", "a tea", "an orange juice", "a glass of water"],
  hint: "I'd like a coffee, please.",
  tip: "Choose a drink: “I'd like a coffee”, “Can I have a tea?” or “A glass of water, please”.",
  reply: "Sure! Large or small?",
  replyEn: "Of course! What size would you like?",
},
    {
  q: "And to eat? We have sandwiches and cookies.",
  en: "And what would you like to eat?",
  accept: ["sandwich", "cookie", "cheese", "egg", "a sandwich", "a cookie", "an egg sandwich", "with cheese", "thats all", "that is all", "that s all"],
  hint: "I'd like a sandwich, please.",
  tip: "Choose some food: “I'd like a sandwich” or “Can I have a cookie?”",
  reply: "Great! Anything else?",
  replyEn: "Great! Would you like something more?",
},
    {
  q: "Here's your coffee. Anything else?",
  en: "Here is your coffee. Would you like something more?",
  accept: ["how much", "how much is it", "how much is _", "how much is a _", "how much are the _", "how much are _", "no thanks how much is it", "no thank you how much is it"],
  hint: "No, thanks. How much is it?",
  tip: "Ask the price: “How much is it?”",
  reply: "It's four dollars.",
  replyEn: "The price is four dollars.",
},
    {
  q: "That's six dollars. Card or cash?",
  en: "The price is six dollars. How would you like to pay?",
  accept: ["card", "cash", "by card", "in cash", "pay by card", "pay in cash", "can i pay by card", "can i pay in cash", "here you are"],
  hint: "Can I pay by card?",
  tip: "Say how you'll pay: “Can I pay by card?” or “Can I pay in cash?”",
  reply: "Sure. Here's your receipt. Have a nice day!",
  replyEn: "Of course. Here is your receipt. Goodbye, and enjoy your day!",
},
    {
  q: "Good afternoon! What would you like?",
  en: "Good afternoon! What can I get you?",
  accept: ["coffee", "tea", "water", "juice", "orange juice", "sandwich", "cookie", "cheese", "egg"],
  hint: "I'd like a coffee and a sandwich, please.",
  tip: "Order something: a drink, some food, or both.",
  reply: "Sure! Coming right up.",
  replyEn: "Of course! It's coming soon.",
},
  ],
  3: [
    {
  q: "You're in a new city. What place are you looking for?",
  en: "Maya asks what place you want to find.",
  accept: ["wheres the _", "where is the _", "is there a _ near here", "is there an _ near here", "is there a _", "is there an _", "the _", "a _", "an _", "the _ please", "where s the _", "station", "hotel", "bank", "pharmacy", "museum", "airport", "cafe", "bus stop", "the station", "the bank"],
  hint: "Where's the …?",
  tip: "Ask for a place: “Where's the station?” or “Is there a pharmacy near here?”",
  reply: "Good question! It's near here.",
  replyEn: "Maya says the place is close by.",
},
    {
  q: "Look at the map. Where's the café, on the left or on the right?",
  en: "Maya asks which side the café is on.",
  accept: ["its on the left", "it is on the left", "its on the right", "it is on the right", "on the left", "on the right", "the left", "the right", "left", "right", "the cafe is on the left", "the cafe is on the right", "it s on the left", "it s on the right"],
  hint: "It's on the left",
  tip: "Say the side: “It's on the left” or “It's on the right”.",
  reply: "Yes, that's right! Great job.",
  replyEn: "Maya says you're correct.",
},
    {
  q: "Is the station far from your home?",
  en: "Maya asks how far the station is from where you live.",
  accept: ["its not far", "it is not far", "its far", "it is far", "not far", "far", "its near here", "it is near here", "its _ minutes on foot", "it is _ minutes on foot", "_ minutes on foot", "its _ minutes", "it is _ minutes", "_ minutes", "no its not far", "no it is not far", "yes its far", "yes it is far", "no", "yes", "it s not far", "it s far", "it s near here", "it s _ minutes on foot", "it s _ minutes", "no it s not far", "yes it s far", "near", "its near", "it s near", "it is near"],
  hint: "It's … minutes on foot.",
  tip: "Say how far: “It's not far” or “It's five minutes on foot”.",
  reply: "Good to know! Thanks.",
  replyEn: "Maya is happy to know.",
},
    {
  q: "Hi! Where to?",
  en: "The ticket seller (Maya) asks where you're going.",
  accept: ["one ticket to the _ please", "one ticket to the _", "two tickets to the _ please", "two tickets to the _", "a ticket to the _ please", "a ticket to the _", "to the _ please", "to the _", "the _ please", "the _", "one ticket to _", "two tickets to _", "a ticket to _", "to _", "downtown", "downtown please", "one ticket please"],
  hint: "One ticket to the …, please.",
  tip: "Buy a ticket: “One ticket to the center, please.”",
  reply: "Here you are. That's three dollars.",
  replyEn: "Maya gives you the ticket and tells you the price.",
},
    {
  q: "Hi! Can I help you?",
  en: "A passer-by (Maya) offers to help you.",
  accept: ["excuse me wheres the _", "excuse me where is the _", "wheres the _", "where is the _", "yes wheres the _", "yes where is the _", "how do i get to the _", "excuse me how do i get to the _", "yes how do i get to the _", "is there a _ near here", "is there an _ near here", "yes is there a _ near here", "excuse me where s the _", "where s the _", "yes where s the _"],
  hint: "Yes, where's the …?",
  tip: "Ask the way: “Where's the …?” or “How do I get to the …?”",
  reply: "Go straight ahead and turn left. It's five minutes on foot.",
  replyEn: "Maya gives you directions: a short walk.",
},
  ],
  4: [
    {
  q: "Hi! What would you like today?",
  en: "The seller asks what you want to buy.",
  accept: ["i d like some _", "i would like some _", "i d like _", "i would like _", "can i have some _", "can i have _", "a kilo of _", "two kilos of _", "half a kilo _", "half a kilo", "_ please", "apples", "tomatoes", "bananas", "potatoes", "olive oil"],
  hint: "I'd like some …, please.",
  tip: "Ask for some food: “I'd like some apples” or “A kilo of potatoes, please”.",
  reply: "Sure! Here you are.",
  replyEn: "The seller says yes and gives it to you.",
},
    {
  q: "Hi there! What are you looking for?",
  en: "The seller asks what you want.",
  accept: ["do you have any _", "do you have _", "are these fresh", "what s this", "what is this", "that one please", "that one", "i d like some _", "i would like some _", "can i have some _", "_ please", "oranges", "apples", "bananas", "tomatoes", "potatoes"],
  hint: "Do you have any …?",
  tip: "Ask if they have something: “Do you have any oranges?”",
  reply: "Yes, we do! They're fresh today.",
  replyEn: "The seller has them, and they're fresh.",
},
    {
  q: "Good morning! The tomatoes are very fresh today.",
  en: "The seller tells you about the tomatoes.",
  accept: ["how much is this", "how much are these", "how much are they", "how much is it", "how much is _", "how much are _", "how much are the _", "how much"],
  hint: "How much are these?",
  tip: "Ask the price: “How much is this?” or “How much are these?”",
  reply: "They're three fifty a kilo.",
  replyEn: "They cost $3.50 for one kilo.",
},
    {
  q: "Here you are. Anything else?",
  en: "The seller asks if you want more.",
  accept: ["no that s all", "no that is all", "that s all", "that is all", "no that s all thanks", "no thanks", "no thank you", "no", "can i have a bag", "yes some _ please", "yes _", "_ please"],
  hint: "No, that's all, thanks.",
  tip: "Finish your order: “No, that's all” or ask for a bag: “Can I have a bag?”",
  reply: "Great. That's eight dollars.",
  replyEn: "Your total is $8.",
},
    {
  q: "Good morning! What would you like?",
  en: "The seller asks what you want.",
  accept: ["do you have any _", "do you have _", "i d like some _", "i would like some _", "i d like _", "i would like _", "can i have some _", "can i have _", "two kilos of _", "a kilo of _", "half a kilo _", "two kilos _", "two kilos please", "half a kilo please", "_ please", "apples", "oranges", "tomatoes", "bananas", "potatoes"],
  hint: "Two kilos of …, please.",
  tip: "Ask for some food and an amount: “Two kilos of apples, please”.",
  reply: "Sure! Two kilos. Anything else?",
  replyEn: "The seller gives you two kilos and asks if you want more.",
},
  ],
  5: [
    {
  q: "Hi! What day is it today?",
  en: "Maya asks what day it is today.",
  accept: ["it s _", "it is _", "today is _", "today s _", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
  hint: "It's …",
  tip: "Say the day: “It's Monday”, or just the day.",
  reply: "Thanks! I never know what day it is.",
  replyEn: "Maya thanks you and says she always forgets the day.",
},
    {
  q: "What time is it now?",
  en: "Maya asks the time.",
  accept: ["it s _ o clock", "it is _ o clock", "it s half past _", "it is half past _", "it s a quarter past _", "it is a quarter past _", "it s a quarter to _", "it is a quarter to _", "it s _ _", "it is _ _", "it s _", "it is _", "_ o clock", "half past _", "a quarter past _", "a quarter to _", "quarter past _", "quarter to _", "_", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "_ thirty", "_ fifteen", "_ forty five"],
  hint: "It's … o'clock.",
  tip: "Say the time: “It's ten o'clock” or “It's half past three”.",
  reply: "Thanks! Oh, I'm late!",
  replyEn: "Maya thanks you and says she's late.",
},
    {
  q: "Are you free tomorrow?",
  en: "Maya asks if you are free tomorrow.",
  accept: ["yes", "no", "sorry", "no sorry", "yes i m free", "yes i am free", "i m free", "i am free", "yes i m free after _", "yes i am free after _", "i m free after _", "i am free after _", "after _", "sorry i m busy", "sorry i am busy", "no sorry i m busy", "no sorry i am busy", "no i m busy", "no i am busy", "i m busy", "i am busy", "sorry i m busy how about _", "sorry i am busy how about _", "how about _"],
  hint: "Yes, I'm free after …",
  tip: "Say yes or no: “Yes, I'm free after six” or “Sorry, I'm busy”.",
  reply: "Okay, thanks for telling me!",
  replyEn: "Maya says okay and thanks you.",
},
    {
  q: "What are you going to do on Saturday?",
  en: "Maya asks about your plan for Saturday.",
  accept: ["i m going to _", "i am going to _", "i m going to _ _", "i am going to _ _", "i m going to _ _ _", "i am going to _ _ _", "i m going to _ _ _ _", "i am going to _ _ _ _", "i m gonna _", "i m gonna _ _", "i m gonna _ _ _", "i m gonna _ _ _ _", "going to _ _", "going to _ _ _"],
  hint: "I'm going to …",
  tip: "Say your plan: “I'm going to see a movie”.",
  reply: "Sounds good! Have fun.",
  replyEn: "Maya likes your plan and says have fun.",
},
    {
  q: "Hi! Are you free on Saturday?",
  en: "Maya asks if you are free on Saturday.",
  accept: ["yes", "no", "sorry", "no sorry", "sounds good", "yes sounds good", "yes i m free", "yes i am free", "i m free", "i am free", "yes i m free after _", "yes i am free after _", "i m free after _", "i am free after _", "after _", "sorry i m busy", "sorry i am busy", "no sorry i m busy", "i m busy", "i am busy", "i m going to be at home", "i am going to be at home", "sorry i m going to be at home", "sorry i am going to be at home", "how about _", "sorry i m busy how about _"],
  hint: "Yes, I'm free after …",
  tip: "Say yes or no: “Yes, I'm free after six” or “Sorry, I'm busy”.",
  reply: "Okay! See you soon.",
  replyEn: "Maya says okay, see you soon.",
},
  ],
};

export const defs: Record<number, LessonDef[]> = {
  1: [
    {
  speak: p("Hello", "A greeting"),
  tip: "Say the h: a soft push of air, like you fog up a glass. It's not silent, and it's not a rough sound from the throat. Stress the second part: heh-LOH. Hear it slowly, then try again.",
  phrases: [p("Hello", "A greeting"), p("Hi", "A short, friendly greeting"), p("Good morning", "A greeting before noon"), p("Hi, how are you?", "A friendly start"), p("Goodbye", "Words for leaving"), p("See you later", "A friendly goodbye")],
},
    {
  speak: p("Nice to meet you", "Said after you meet someone"),
  tip: "Make “meet” long, like the ee in sheep. “To” is short and soft: tuh. Join “meet you” so it sounds like MEE-chew: nice-tuh-MEE-chew. Hear it slowly, then try again.",
  phrases: [p("What's your name?", "Asking someone's name"), p("My name is Anna", "Saying your name"), p("I'm Sam", "A short way to say your name"), p("I'm Anna", "Another short way to say your name"), p("Nice to meet you", "Said after you meet someone"), p("Nice to meet you too", "The answer to “Nice to meet you”")],
},
    {
  speak: p("I'm from Brazil", "Saying where you're from"),
  tip: "The r in “from” and “Brazil” is not rolled or tapped: curl your tongue back and don't let it touch your mouth. Stress the end: bruh-ZIL. Hear it slowly, then try again.",
  phrases: [p("Where are you from?", "Asking someone's country"), p("I'm from Brazil", "Saying where you're from"), p("I'm from Mexico", "Another country answer"), p("I live in Madrid", "Saying the city where you live"), p("And you?", "Asking the same question back"), p("I'm from France, and you?", "Answering and asking back")],
},
    {
  speak: p("I'm fine, thanks", "A good answer"),
  tip: "For the th in “thanks”, put the tip of your tongue between your teeth and blow air. It's not t, s or f. Close your lips for the m in “I'm”. Hear it slowly, then try again.",
  phrases: [p("How are you?", "Asking how someone feels"), p("I'm fine, thanks", "A good answer"), p("I'm good, thanks", "Another good answer"), p("Not bad", "So-so, OK"), p("I'm tired", "Saying how you feel"), p("Fine, and you?", "Answering and asking back")],
},
    {
  speak: p("Hi, I'm Sam. I'm from Italy.", "Saying your name and your country"),
  tip: "Say the h in “Hi”, close your lips on each m in “I'm”, and stress the start of Italy: IT-uh-lee. Hear it slowly, then try again.",
  phrases: [p("Hello, I'm Sam", "Greeting and saying your name"), p("Where are you from?", "Asking someone's country"), p("I'm from Italy", "Saying where you're from"), p("Nice to meet you", "A polite thing to say after you meet"), p("I'm fine, thanks", "A good answer to “How are you?”"), p("Goodbye", "Words for leaving")],
},
  ],
  2: [
    {
  speak: p("I'd like a coffee", "A polite way to order a coffee"),
  tip: "“I'd” is one sound, like the word “eyed”, with a soft d at the end. The “a” is a short, weak “uh”: eyed-like-uh-KAW-fee. Hear it slowly, then try again.",
  phrases: [p("I'd like a coffee", "A polite way to order a coffee"), p("Can I have a tea?", "Another way to ask for a tea"), p("A glass of water, please", "Asking for water"), p("I'd like an orange juice", "Ordering a juice (an before a vowel sound)"), p("Large or small?", "The server asks what size"), p("Small, please", "Choosing the small size")],
},
    {
  speak: p("I'd like a sandwich", "Ordering a sandwich"),
  tip: "In “sandwich”, the a is like the a in cat, and most Americans don't say the d: SAN-wich. Put the stress on the first part. Hear it slowly, then try again.",
  phrases: [p("I'd like a sandwich", "Ordering a sandwich"), p("What do you have?", "Asking what food there is"), p("An egg sandwich, please", "Ordering a sandwich with egg"), p("With cheese, please", "Choosing what is inside"), p("Can I have a cookie?", "Asking for a sweet snack"), p("That's all, thanks", "Saying your order is finished")],
},
    {
  speak: p("How much is it?", "Asking the price of one thing"),
  tip: "Stress “much” and let your voice go down at the end. With how, what and where questions, English voices fall, not rise. Hear it slowly, then try again.",
  phrases: [p("How much is it?", "Asking the price of one thing"), p("How much is a coffee?", "Asking the price of a coffee"), p("How much are the cookies?", "Asking the price of many things"), p("It's four dollars", "An answer with a price"), p("They're two dollars", "A price for many things"), p("That's fine", "Saying OK to the price")],
},
    {
  speak: p("Can I pay by card?", "Asking to pay with a card"),
  tip: "Say the r in “card”: curl your tongue back a little, and don't tap or roll it. End with a clear d: KARD. “Can” is short and quick: k'n. Hear it slowly, then try again.",
  phrases: [p("Can I pay by card?", "Asking to pay with a card"), p("Can I pay in cash?", "Asking to pay with money"), p("Here you are", "What you say when you give money"), p("Can I have the receipt?", "Asking for the paper that shows you paid"), p("Have a nice day", "A friendly goodbye to staff"), p("Thanks, you too", "Answering “Have a nice day”")],
},
    {
  speak: p("I'd like a coffee and a sandwich, please", "Ordering a drink and food together"),
  tip: "Join “coffee and a” smoothly: KAW-fee-an-duh. “And” and “a” are short and soft; stress COF and SAND. Say it all in one breath. Hear it slowly, then try again.",
  phrases: [p("I'd like a coffee, please", "Ordering a coffee politely"), p("Can I have a tea?", "Another way to ask for a tea"), p("That's all, thanks", "Saying your order is finished"), p("How much is it?", "Asking the price of one thing"), p("Can I pay by card?", "Asking to pay with a card"), p("Thank you", "Saying thanks")],
},
  ],
  3: [
    {
  speak: p("Where's the station?", "Asking for the station"),
  tip: "Stress the first part of “station”: STAY-shun. The end “-tion” sounds like “shun”, not “see-on”. And “where's” ends with a soft z sound: wairz. Hear it slowly, then try again.",
  phrases: [p("Where's the station?", "Asking for the station"), p("Where's the hotel?", "Asking for the hotel"), p("It's near here", "It's close by"), p("The bank is on Main Street", "Saying which street the bank is on"), p("Is there a pharmacy near here?", "Looking for a pharmacy close by"), p("There's a bank near here", "A bank is close by")],
},
    {
  speak: p("It's on the left", "You'll see it on your left"),
  tip: "Make the l in “left” light and clear: put your tongue tip behind your top teeth. Don't drop the t at the end: LEFT, not LEF. Hear it slowly, then try again.",
  phrases: [p("Turn left", "Go to the left"), p("Turn right", "Go to the right"), p("Go straight ahead", "Keep going, don't turn"), p("It's on the left", "You'll see it on your left"), p("It's on the right", "You'll see it on your right"), p("Turn left at the bank", "Turn left when you get to the bank")],
},
    {
  speak: p("How do I get to the station?", "Asking the way to the station"),
  tip: "Say “how do I” fast, as one word: how-da-eye. Then stress the big words: GET and STAY-shun. Hear it slowly, then try again.",
  phrases: [p("Excuse me", "Getting someone's attention politely"), p("How do I get to the station?", "Asking the way to the station"), p("Is it far?", "Asking about the distance"), p("It's five minutes on foot", "It's a short walk"), p("It's not far", "It's close"), p("Excuse me, how do I get to the bank?", "Politely asking the way to the bank")],
},
    {
  speak: p("One ticket to the center, please", "Buying a ticket to the center"),
  tip: "In “ticket”, the i is short, like the i in ship: TIK-it. In “center”, stress the first part: SEN-ter. For the American r at the end, curl your tongue back a little; don't roll it. Hear it slowly, then try again.",
  phrases: [p("Which bus goes to the airport?", "Asking about the bus to the airport"), p("One ticket to the center, please", "Buying a ticket to the center"), p("What time is the next train?", "Asking when the next train leaves"), p("Does this bus stop at the museum?", "Checking the bus goes to the museum"), p("Where's the bus stop?", "Asking where to wait for the bus"), p("Two tickets to the airport, please", "Buying two tickets to the airport")],
},
    {
  speak: p("Excuse me, where's the bank?", "Politely asking where the bank is"),
  tip: "Stress the middle of “excuse”: ik-SKYOOZ-mee. The s sounds like a z, and so does the end of “where's”. Hear it slowly, then try again.",
  phrases: [p("Excuse me, where's the bank?", "Politely asking where the bank is"), p("Turn left", "Go to the left"), p("Go straight ahead", "Keep going, don't turn"), p("Is it far?", "Asking about the distance"), p("It's five minutes on foot", "It's a short walk"), p("Thank you very much", "Thanks a lot")],
},
  ],
  4: [
    {
  speak: p("Two kilos of tomatoes, please", "Asking for an amount of tomatoes"),
  tip: "The -s at the end of “kilos” and “tomatoes” sounds like a buzzing z, not a soft s: KEE-lohz, tuh-MAY-tohz. Put the stress on MAY. Hear it slowly, then try again.",
  phrases: [p("I'd like some apples", "Asking for some apples"), p("Two kilos of tomatoes, please", "Asking for an amount of tomatoes"), p("A bottle of olive oil", "Asking for one bottle of oil"), p("Half a kilo, please", "Asking for a smaller amount"), p("A kilo of potatoes, please", "Asking for one kilo of potatoes"), p("Can I have some bananas?", "Politely asking for bananas")],
},
    {
  speak: p("Do you have any oranges?", "Asking if they have oranges"),
  tip: "After a j sound, the plural -es adds a whole extra syllable: OR-in-jiz, three beats. Let your voice go up at the end of the question. Hear it slowly, then try again.",
  phrases: [p("Do you have any oranges?", "Asking if they have oranges"), p("Are these fresh?", "Asking about quality"), p("What's this?", "Asking about a thing you don't know"), p("That one, please", "Pointing and choosing"), p("This one or that one?", "The seller asks which one"), p("Yes, they're fresh", "The seller says they're good")],
},
    {
  speak: p("How much are these?", "Asking the price of many things"),
  tip: "For “these”, put the tip of your tongue between your teeth and buzz: it isn't a d or a z. The ee is long, like in “see”: theez. Hear it slowly, then try again.",
  phrases: [p("How much is this?", "Asking the price of one thing"), p("How much are these?", "Asking the price of many things"), p("It's three fifty a kilo", "A price: $3.50 for one kilo"), p("That's expensive", "Saying the price is high"), p("That's cheap", "Saying the price is low"), p("Thirteen or thirty?", "Checking a number you heard")],
},
    {
  speak: p("Keep the change", "Letting them keep the extra money"),
  tip: "“Keep the change” has a long ee in “keep”, like in “see”, and a clear p at the end. “Change” is one beat, ending in the j sound of “jam”. Hear it slowly, then try again.",
  phrases: [p("Anything else?", "The seller asks if you want more"), p("No, that's all", "Ending the order"), p("Can I have a bag?", "Asking for a bag"), p("Keep the change", "Letting them keep the extra money"), p("Here's your change", "The seller gives you money back"), p("Yes, some onions, please", "Asking for one more thing")],
},
    {
  speak: p("Two kilos, please", "Asking for an amount"),
  tip: "Stress the first part of “kilos”: KEE-lohz, with a long ee and a buzzing z at the end. Say it in one smooth breath. Hear it slowly, then try again.",
  phrases: [p("Do you have any apples?", "Asking if they have apples"), p("How much are they?", "Asking the price of many things"), p("Two kilos, please", "Asking for an amount"), p("No, that's all", "Ending the order"), p("Can I have a bag?", "Asking for a bag"), p("Thanks, goodbye", "Saying thank you and leaving")],
},
  ],
  5: [
    {
  speak: p("It's Thursday", "Today is day four of the week"),
  tip: "For “th”, put the tip of your tongue between your teeth and blow gently: THURZ-day. Don't say “t”, “s” or “f”. The “ur” is like the “ir” in “bird”. Hear it slowly, then try again.",
  phrases: [p("What day is it?", "Asking the day"), p("It's Monday", "The day today"), p("It's Thursday", "Today is day four of the week"), p("Today is Wednesday", "Saying today's day"), p("I'm free on Saturday", "An open day"), p("See you on Friday", "Planning to meet")],
},
    {
  speak: p("It's four forty-five", "4:45"),
  tip: "In “forty”, Americans say the t like a quick, soft d: FOR-dee. End “five” with a real v: touch your top teeth to your bottom lip. Hear it slowly, then try again.",
  phrases: [p("What time is it?", "Asking the time"), p("It's ten o'clock", "10:00"), p("It's three thirty", "3:30"), p("It's two fifteen", "2:15"), p("It's four forty-five", "4:45"), p("At seven o'clock", "A clock time")],
},
    {
  speak: p("Are you free tomorrow?", "Asking a friend"),
  tip: "“Free” has a long ee, like in “see”. Stress the middle of “tomorrow”: tuh-MAR-oh. Let your voice go up at the end, like a question. Hear it slowly, then try again.",
  phrases: [p("Are you free tomorrow?", "Asking a friend"), p("Yes, I'm free", "Saying yes"), p("Sorry, I'm busy", "Saying no politely"), p("I'm busy on Monday", "A day with no free time"), p("I'm free after six", "A free time"), p("How about Sunday?", "A suggestion")],
},
    {
  speak: p("I'm going to see a movie", "A plan"),
  tip: "In everyday speech, Americans say “going to” fast, like “gonna”: I'm GON-na see a MOO-vee. “Movie” has a long oo, like in “food”. Hear it slowly, then try again.",
  phrases: [p("Let's meet at the park", "A plan with a place"), p("Let's meet at the station", "Another meeting place"), p("What time should we meet?", "Asking the time"), p("I'm going to see a movie", "A plan"), p("I'm going to visit the museum", "Another plan"), p("Sounds good!", "Agreeing")],
},
    {
  speak: p("Are you free on Saturday?", "Invite"),
  tip: "In fast speech “on” is short and weak, almost “un”: are you FREE un SAT-er-day? Stress the first part of “Saturday”, and say its t like a quick, soft d. Hear it slowly, then try again.",
  phrases: [p("Are you free on Saturday?", "Invite"), p("I'm going to be at home", "A plan"), p("Let's meet at the park", "A plan with a place"), p("What time should we meet?", "Asking the time"), p("See you at six", "Time"), p("Sounds good!", "Agreeing")],
},
  ],
};

const twins: [string, string][] = [["Hello", "Hi"], ["My name is Anna", "I'm Anna"], ["I'm fine, thanks", "I'm good, thanks"], ["I'd like a coffee", "I'd like a coffee, please"], ["It's near here", "It's not far"], ["Where's the station?", "How do I get to the station?"], ["How much are these?", "How much are they?"]];
const alsoRight: Record<string, string[]> = {
  "Hi, how are you?": ["Hello", "Hey"],
  "Hello, I'm Sam": ["Hi", "Hey"],
  "I'm fine, thanks": ["good", "OK"],
  "I'm good, thanks": ["fine", "OK"],
  "Goodbye": ["Bye"],
  "Here you are": ["go"],
  "Thank you": ["Thanks"],
  "Can I have the receipt?": ["a"],
  "That's all, thanks": ["thank", "you"],
  "Where's the station?": ["Where is"],
  "It's near here": ["It is"],
  "Thank you very much": ["Thanks"],
  "Go straight ahead": ["Keep"],
  "Do you have any oranges?": ["some"],
  "Do you have any apples?": ["some"],
  "How much is this?": ["that", "it"],
  "How much are these?": ["those", "they"],
  "How much are they?": ["these", "those"],
  "That one, please": ["This"],
  "That's expensive": ["It's"],
  "That's cheap": ["It's"],
  "Can I have a bag?": ["Could"],
  "Can I have some bananas?": ["Could"],
  "I'm free on Saturday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Sunday"],
  "See you on Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"],
  "It's Monday": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  "At seven o'clock": ["one", "two", "three", "four", "five", "six", "eight", "nine", "ten", "eleven", "twelve"],
  "How about Sunday?": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "tomorrow"],
  "Let's meet at the park": ["station", "café", "hotel", "museum"],
  "Let's meet at the station": ["park", "café", "hotel", "museum"],
  "See you at six": ["one", "two", "three", "four", "five", "seven", "eight", "nine", "ten", "eleven", "twelve"],
};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "and",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space.
  dangling: ["a", "an", "the", "to", "of", "in", "on", "at", "for", "with", "from", "and", "or", "but", "my", "your", "his", "her", "i", "im", "id", "ill", "name", "is", "am", "are", "like", "have", "some"],
};
