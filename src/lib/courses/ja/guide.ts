import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Japan and the Kansai way of talking) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Romaji, kana and spaces",
        text: "Japanese is written in kana (two sound alphabets) and kanji (characters that carry meaning). This course shows romaji first, which is Japanese written in our letters, so you can start speaking right away. The kana track runs beside the units, so you can learn to read at your own pace. Real Japanese is written with no spaces between words. Here we put a space between words so you can see where each one starts and ends.",
        examples: [p("Watashi wa Yui desu.", "I'm Yui"), p("Konnichiwa.", "Hello")],
      },
      {
        title: "X wa Y desu",
        text: "This is your first sentence pattern. Wa marks the topic, the thing you are talking about. It is written with the kana は, which is usually read “ha”, but here it is always said “wa”. Desu comes at the end. It works like “am”, “is” or “are”, and it makes the sentence polite. No joins two words like “of” or the English ’s: watashi no namae is “my name”. You don't need to say watashi every time: “Yui desu” is enough when it's clear who you mean.",
        examples: [p("Watashi wa Yui desu.", "I'm Yui"), p("Shusshin wa Rondon desu.", "I'm from London"), p("Watashi no namae wa Yui desu.", "My name is Yui")],
      },
      {
        title: "Ka makes a question",
        text: "To ask a question, add ka to the end of a sentence. Nothing else changes, and the word order stays the same. “Genki desu” means “I'm fine”, so “Ogenki desu ka?” asks “Are you well?” To speak to someone, use their name and -san (Tanaka-san) instead of “you”. Japanese speakers rarely say anata to a person whose name they know.",
        examples: [p("Tanaka-san desu ka?", "Are you Mr. Tanaka? / Are you Ms. Tanaka?"), p("Ogenki desu ka?", "How are you? (polite)"), p("Onamae wa nan desu ka?", "What's your name? (polite)")],
      },
    ],
    sounds: [
      { word: "Desu", tip: "The u at the end is almost silent, so it sounds like “dess”. The same goes for “-masu”, which sounds like “mass”." },
      { word: "Konnichiwa", tip: "Hold the double n for an extra beat, and keep every syllable even: kon-nee-chee-wah." },
      { word: "Sayōnara", tip: "The ō is a long o. Hold it twice as long as a short one: sah-yoh-oh-nah-rah. If you make it short, the word sounds wrong." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is the warm Osaka thank-you. You hear it most from older people and in shops. Arigatō gozaimasu works everywhere.",
      },
      {
        en: "No, that's not right",
        spain: "Iie, chigaimasu.",
        latam: "Iie, chaimasu.",
        note: "Chaimasu is the Kansai way to say chigaimasu. It is friendly and casual.",
      },
      {
        en: "That's right",
        spain: "Sō desu.",
        latam: "Sō ya.",
        note: "Sō ya is relaxed, for friends only. With strangers and staff, Kansai people also say Sō desu.",
      },
      {
        en: "How's it going?",
        spain: "Ogenki desu ka?",
        latam: "Mōkarimakka?",
        note: "Mōkarimakka (Making money?) is the famous old Osaka shopkeeper greeting. The answer is Bochi bochi denna (So-so). Today people mostly say it as a joke. Standard Japanese is used in class, on TV and with people you don't know, so learn that first. In Osaka you will hear Kansai speech among friends and locals.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
