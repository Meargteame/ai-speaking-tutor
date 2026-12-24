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
  accept: ["im _", "i am _", "my name is _", "my names _", "_", "_ _", "hi im _", "hello im _", "hi i am _", "hello i am _", "hi my name is _", "hello my name is _", "im _ nice to meet you", "i am _ nice to meet you", "my name is _ nice to meet you", "_ nice to meet you"],
  hint: "I'm …",
  tip: "Say your name: “I'm …” or “My name is …”.",
  reply: "Nice to meet you!",
  replyEn: "Maya is happy to meet you",
},
    {
  q: "Where are you from?",
  en: "Maya asks your country",
  accept: ["im from _", "i am from _", "im from _ _", "i am from _ _", "from _", "from _ _", "_", "_ _", "im from _ and you", "i am from _ and you", "im from _ _ and you", "i am from _ _ and you", "i live in _", "i live in _ _", "im from _ i live in _", "i am from _ i live in _"],
  hint: "I'm from …",
  tip: "Say your country: “I'm from …”.",
  reply: "Oh, nice! I'm from Chicago.",
  replyEn: "Maya likes your answer and says she's from Chicago",
},
    {
  q: "How are you today?",
  en: "Maya asks how you feel",
  accept: ["im fine", "i am fine", "im fine thanks", "i am fine thanks", "im fine thank you", "i am fine thank you", "fine", "fine thanks", "fine thank you", "im good", "i am good", "im good thanks", "i am good thanks", "good", "good thanks", "not bad", "im tired", "i am tired", "tired", "im ok", "i am ok", "ok", "fine and you", "good and you", "not bad and you", "im fine and you", "im fine thanks and you", "i am fine thanks and you", "im good thanks and you", "im tired and you", "i am tired and you", "well", "im well", "great", "im great", "okay", "im okay", "all right", "alright", "im all right"],
  hint: "I'm fine, thanks. And you?",
  tip: "Say how you feel: “I'm fine, thanks”, “Not bad” or “I'm tired”.",
  reply: "I'm good, thanks!",
  replyEn: "Maya says she's good too",
},
    {
  q: "Hi! I'm Maya. What's your name, and where are you from?",
  en: "Maya asks your name and your country",
  accept: ["im _ im from _", "i am _ i am from _", "im _ and im from _", "i am _ and i am from _", "im _ from _", "i am _ from _", "im _ im from _ _", "i am _ i am from _ _", "my name is _ im from _", "my name is _ i am from _", "my name is _ and im from _", "hi im _ im from _", "hello im _ im from _", "hi i am _ i am from _", "hello i am _ i am from _", "hi my name is _ im from _", "hello my name is _ im from _", "_ from _", "_ _", "im _ im from _ nice to meet you", "hi im _ im from _ nice to meet you"],
  hint: "Hi, I'm … I'm from …",
  tip: "Say your name and your country: “I'm … I'm from …”.",
  reply: "Nice to meet you!",
  replyEn: "Maya is happy to meet you",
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
};

const twins: [string, string][] = [["Hello", "Hi"], ["My name is Anna", "I'm Anna"], ["I'm fine, thanks", "I'm good, thanks"]];
const alsoRight: Record<string, string[]> = {
  "Hi, how are you?": ["Hello", "Hey"],
  "Hello, I'm Sam": ["Hi", "Hey"],
  "I'm fine, thanks": ["good", "OK"],
  "I'm good, thanks": ["fine", "OK"],
  "Goodbye": ["Bye"],
};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "and",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space.
  dangling: ["a", "an", "the", "to", "of", "in", "on", "at", "for", "with", "from", "and", "or", "but", "my", "your", "his", "her", "i", "im", "id", "ill", "name", "is", "am", "are", "like", "have", "some"],
};
