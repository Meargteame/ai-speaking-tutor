import type { CheckpointDef } from "@/lib/course/types";

/** The unit checkpoints: a short role-play for each unit, answered out loud. Added unit by unit with the drafter. */
const unit1Def: CheckpointDef = {
  title: "At the hostel",
  who: "Pip, a traveler",
  kind: "pip",
  prop: "suitcase",
  scene: "It is evening at a hostel in Tokyo. A traveler named Pip sits down next to you. Greet Pip, say your name and where you are from, then say good night.",
  headline: "You can greet someone and introduce yourself",
  tasks: [
    { id: "greet", label: "Greet Pip", doneWhen: "You said hello or good evening in Japanese" },
    { id: "name", label: "Say your name", doneWhen: "You said your name with desu" },
    { id: "from", label: "Say where you are from", doneWhen: "You named your city or country" },
    { id: "bye", label: "Say good night", doneWhen: "You said good night or goodbye in Japanese" },
  ],
  turns: [
    {
      waiter: "Konbanwa!",
      en: "Good evening!",
      you: "Konbanwa.",
      keys: ["konbanwa", "konbanha", "konnichiwa", "konnichiha", "hajimemashite"],
      hint: "Konbanwa.",
      note: "It is evening, so “Konbanwa” fits best. “Konnichiwa” is fine too.",
      completes: "greet",
    },
    {
      waiter: "Hajimemashite. Pippu desu. Onamae wa nan desu ka?",
      en: "Nice to meet you. I'm Pip. What's your name?",
      you: "Hajimemashite. Watashi wa Yui desu.",
      keys: ["desu", "namae"],
      hint: "Hajimemashite. Watashi wa … desu.",
      note: "Use your own name. Just “… desu” is fine too.",
      completes: "name",
    },
    {
      waiter: "Yoroshiku onegaishimasu. Shusshin wa doko desu ka?",
      en: "Pleased to meet you. Where are you from?",
      you: "Shusshin wa Burajiru desu.",
      keys: ["shusshin", "desu", "jin", "burajiru", "mekishiko", "indoneshia", "betonamu", "kara"],
      hint: "Shusshin wa … desu.",
      note: "Say your own city or country: Burajiru, Mekishiko, Indoneshia, Betonamu…",
      completes: "from",
    },
    {
      waiter: "Sō desu ka! Shusshin wa Rondon desu. Dewa, oyasumi nasai!",
      en: "Oh, really! I'm from London. Well, good night!",
      you: "Oyasumi nasai.",
      keys: ["oyasumi", "oyasuminasai", "mata", "sayounara"],
      hint: "Oyasumi nasai.",
      note: "Or “Dewa, mata.” (See you later).",
      completes: "bye",
    },
  ],
  closing: { waiter: "Dewa, mata!", en: "See you later!" },
  words: ["shusshin", "hajimemashite", "oyasumi nasai"],
  tint: "var(--tint-pink)",
};

export const checkpoints: Record<number, CheckpointDef> = { 1: unit1Def };
