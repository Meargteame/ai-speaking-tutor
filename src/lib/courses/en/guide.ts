import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, American and British English) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Saying hello, your name, where you're from, and asking how someone is.",
    notes: [
      {
        title: "I'm = I am",
        text: "“I'm” is the short form of “I am”. In everyday speech, Americans almost always say “I'm”. Use it for your name, your country and how you feel. Always say the “I”: English sentences need a subject, so “From Brazil” alone is only a short answer.",
        examples: [p("I'm Sam", "My name is Sam"), p("I'm from Brazil", "My country is Brazil"), p("I'm tired", "I feel tired")],
      },
      {
        title: "Questions with “are you”",
        text: "To ask a question, put the question word first, then “are you”: “Where are you from?”, “How are you?”. For a name, say “What's your name?” (“What's” = “What is”). “And you?” is a short way to ask the same question back. Let your voice go down at the end of these questions, and up on “And you?”.",
        examples: [p("Where are you from?", "Asking someone's country"), p("How are you?", "Asking how someone feels"), p("What's your name?", "Asking someone's name")],
      },
      {
        title: "Polite and friendly",
        text: "English has only one “you”, for friends and for strangers. To be polite, add “please” and “thanks”, and use “Could you…?” for requests. In shops and hotels, staff may say “sir” to a man and “ma'am” to a woman. “Hi” and “See you later” are friendly; “Hello”, “Good morning” and “Goodbye” are a little more formal and work everywhere.",
        examples: [p("Good morning, ma'am", "A polite greeting to a woman"), p("Thanks", "A short thank you"), p("Nice to meet you", "A polite thing to say after you meet")],
      },
    ],
    sounds: [
      { word: "Hello", tip: "Say the h: a soft push of air, like you fog up a glass. Not silent, not rough from the throat: heh-LOH." },
      { word: "Thanks", tip: "Put the tip of your tongue between your teeth and blow: th. Not “tanks”, “sanks” or “fanks”." },
      {
        word: "Meet",
        tip: "A long ee, like in “sheep”. English also has a short i, like in “ship”. You'll practice “ship / sheep” later; for now, make “meet” long.",
      },
    ],
    regional: [
      {
        en: "I feel well (answer to “How are you?”)",
        spain: "I'm good, thanks",
        latam: "I'm fine, thanks / I'm well",
        note: "Both are fine everywhere. Americans very often say “I'm good” or just “Good, you?”.",
      },
      { en: "A friendly hello", spain: "Hi / Hey", latam: "Hiya / All right?", note: "In the US, “Hey, how's it going?” is a very common casual hello." },
      {
        en: "A friendly goodbye",
        spain: "See you later / Bye",
        latam: "See you later / Cheers",
        note: "Americans often say “See ya!” or “Bye!”, and “Have a good one!” in shops.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
