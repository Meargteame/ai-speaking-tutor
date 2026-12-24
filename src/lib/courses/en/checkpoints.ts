import type { CheckpointDef } from "@/lib/course/types";

/** The unit checkpoints: a short role-play for each unit, answered out loud. Added unit by unit with the drafter. */
const unit1Def: CheckpointDef = {
  title: "At the hostel",
  who: "Sam at the hostel desk",
  kind: "pip",
  prop: "key",
  scene: "You're at a hostel desk in New York. Say hello to Sam, tell him your name and where you're from, and say how you are.",
  headline: "You can greet someone and introduce yourself",
  tasks: [
    { id: "greet", label: "Say hello", doneWhen: "You greeted Sam" },
    { id: "name", label: "Say your name", doneWhen: "You told Sam your name" },
    { id: "from", label: "Say where you're from", doneWhen: "You said your country or city" },
    { id: "feel", label: "Say how you are", doneWhen: "You said how you feel" },
  ],
  turns: [
    {
      waiter: "Hi! Good morning!",
      en: "Sam greets you",
      you: "Good morning!",
      keys: ["hello", "hi", "hey", "morning"],
      hint: "Good morning!",
      note: "Or just “Hello” or “Hi”.",
      completes: "greet",
    },
    {
      waiter: "I'm Sam. What's your name?",
      en: "Sam tells you his name and asks yours",
      you: "I'm Anna. Nice to meet you.",
      keys: ["im", "i am", "my name", "name", "nice"],
      hint: "I'm …",
      note: "Or “My name is …”.",
      completes: "name",
    },
    {
      waiter: "Nice to meet you too. Where are you from?",
      en: "Sam is happy to meet you and asks your country",
      you: "I'm from Brazil. And you?",
      keys: ["from", "live", "brazil", "mexico", "france", "italy", "spain", "germany", "portugal", "argentina", "colombia", "chile", "peru"],
      hint: "I'm from …",
      note: "Add “And you?” to ask Sam back.",
      completes: "from",
    },
    {
      waiter: "I'm from Chicago. How are you today?",
      en: "Sam says he's from Chicago and asks how you feel",
      you: "I'm good, thanks. And you?",
      keys: ["fine", "good", "bad", "tired", "ok", "well", "great", "okay", "right"],
      hint: "I'm fine, thanks. And you?",
      note: "Or “Not bad” or “I'm tired”.",
      completes: "feel",
    },
  ],
  closing: { waiter: "I'm fine, thanks! Welcome to the hostel.", en: "Sam says he's fine and welcomes you" },
  words: ["hostel", "welcome", "today"],
  tint: "var(--tint-pink)",
};

export const checkpoints: Record<number, CheckpointDef> = { 1: unit1Def };
