import { checkpoint as cafe } from "./course";

/* One role-play checkpoint per unit. Sample content. */

export type Turn = { waiter: string; en: string; you: string; hint?: string; note?: string; completes: string };
export type CheckpointDef = {
  title: string;
  who: string;
  kind: "maya" | "pip" | "sunny" | "momo";
  prop?: "coffee" | "key" | "heart" | "suitcase";
  tint: string;
  scene: string;
  headline: string;
  tasks: { id: string; label: string; doneWhen: string }[];
  turns: Turn[];
  closing: { waiter: string; en: string };
  done: string[];
  slip: { wrong: string; right: string; tail: string };
  words: string[];
  repeat: string;
};

const cafeDef: CheckpointDef = {
  title: cafe.title,
  who: "the waiter",
  kind: "sunny",
  prop: "coffee",
  tint: "var(--tint-peach)",
  scene: cafe.scene,
  headline: "You can order at a café",
  tasks: [...cafe.tasks],
  turns: cafe.turns.map((t) => ({ ...t, note: t.completes === "pay" ? "Careful: “la cuenta”, not “el cuenta”. The waiter says it right back." : undefined })),
  closing: { ...cafe.closing },
  done: ["Clear, confident ordering", "You used the hint at the right moment"],
  slip: { wrong: "el cuenta", right: "la cuenta", tail: ", por favor" },
  words: ["bocadillo", "cuenta", "euros"],
  repeat: "Repeat the last lesson",
};

const streetDef: CheckpointDef = {
  title: "Getting around",
  who: "a passer-by",
  kind: "pip",
  prop: "suitcase",
  tint: "var(--tint-green)",
  scene: "You are in a small town and you need the station. Ask the way, follow the answer, ask if it is far, and buy a ticket.",
  headline: "You can ask for and follow directions",
  tasks: [
    { id: "ask", label: "Ask where the station is", doneWhen: "You asked in Spanish" },
    { id: "follow", label: "Understand the directions", doneWhen: "You repeated or confirmed them" },
    { id: "far", label: "Ask if it is far", doneWhen: "You asked in Spanish" },
    { id: "ticket", label: "Buy a ticket", doneWhen: "You asked for a ticket politely" },
  ],
  turns: [
    { waiter: "¡Hola! ¿Necesita ayuda?", en: "Hello! Do you need help?", you: "Perdone, ¿dónde está la estación?", completes: "ask" },
    { waiter: "Todo recto y a la derecha.", en: "Straight ahead and to the right.", you: "Todo recto, a la derecha. Gracias.", hint: "todo recto", completes: "follow" },
    { waiter: "De nada.", en: "You are welcome.", you: "¿Está lejos?", completes: "far" },
    { waiter: "No, está muy cerca.", en: "No, it is very near.", you: "Un billete, por favor.", note: "Nice: “billete” sounds like bi-YE-te.", completes: "ticket" },
  ],
  closing: { waiter: "Buen viaje.", en: "Have a good trip." },
  done: ["You asked the way politely", "You repeated the directions to check them"],
  slip: { wrong: "a la derechas", right: "a la derecha", tail: "" },
  words: ["estación", "derecha", "billete"],
  repeat: "Repeat the last lesson",
};

const partyDef: CheckpointDef = {
  title: "Talking about yourself",
  who: "a new friend",
  kind: "momo",
  prop: "heart",
  tint: "var(--tint-pink)",
  scene: "You are at a small party and meet someone new. Talk about your family, your work and your hobbies, and ask them a question.",
  headline: "You can talk about yourself",
  tasks: [
    { id: "family", label: "Talk about your family", doneWhen: "You said who is in your family" },
    { id: "work", label: "Say what you do", doneWhen: "You said your work or study" },
    { id: "hobby", label: "Share a hobby", doneWhen: "You said what you like" },
    { id: "ask", label: "Ask them a question", doneWhen: "You asked in Spanish" },
  ],
  turns: [
    { waiter: "¡Hola! ¿Tienes hermanos?", en: "Hi! Do you have brothers or sisters?", you: "Sí, tengo dos hermanos.", completes: "family" },
    { waiter: "¡Qué bien! ¿A qué te dedicas?", en: "Nice! What do you do?", you: "Trabajo en una oficina.", hint: "trabajo en", completes: "work" },
    { waiter: "Yo soy profesora. ¿Qué te gusta hacer?", en: "I am a teacher. What do you like to do?", you: "Me gusta leer y cantar.", completes: "hobby" },
    { waiter: "¡A mí también!", en: "Me too!", you: "¿Y a ti, te gusta bailar?", note: "Good: “¿Y a ti…?” keeps the chat going.", completes: "ask" },
  ],
  closing: { waiter: "Sí, me encanta. Mucho gusto.", en: "Yes, I love it. Nice to meet you." },
  done: ["You kept the conversation going", "You asked a question back"],
  slip: { wrong: "yo tiene", right: "yo tengo", tail: " dos hermanos" },
  words: ["hermanos", "oficina", "bailar"],
  repeat: "Repeat the last lesson",
};

export const checkpoints: Record<number, CheckpointDef> = { 3: cafeDef, 4: streetDef, 5: partyDef };
export const checkpointFor = (unitId: number): CheckpointDef => checkpoints[unitId] ?? cafeDef;
