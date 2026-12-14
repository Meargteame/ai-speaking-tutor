/*
 * One role-play checkpoint per unit. In each turn the learner answers out
 * loud; the task counts as done when what they said contains one of `keys`
 * (accents and case ignored), so they can answer in their own words.
 */

export type Turn = { waiter: string; en: string; you: string; keys: string[]; hint?: string; note?: string; completes: string };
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
  words: string[];
};

const helloDef: CheckpointDef = {
  title: "Hello and introductions",
  who: "Lucía",
  kind: "momo",
  prop: "heart",
  tint: "var(--tint-pink)",
  scene: "You meet Lucía at a language exchange in Madrid. Say hello, tell her your name and where you are from, and ask how she is.",
  headline: "You can greet people and introduce yourself",
  tasks: [
    { id: "greet", label: "Say hello", doneWhen: "You greeted her in Spanish" },
    { id: "name", label: "Say your name", doneWhen: "You said “me llamo…” or “soy…”" },
    { id: "from", label: "Say where you are from", doneWhen: "You said “soy de…” or “vivo en…”" },
    { id: "ask", label: "Ask how she is", doneWhen: "You asked in Spanish" },
  ],
  turns: [
    { waiter: "¡Hola! Buenas tardes.", en: "Hi! Good afternoon.", you: "Hola, buenas tardes.", keys: ["hola", "buenas", "buenos"], completes: "greet" },
    { waiter: "Me llamo Lucía. ¿Cómo te llamas?", en: "My name is Lucía. What is your name?", you: "Me llamo Ana. Mucho gusto.", keys: ["me llamo", "llamo", "soy"], hint: "me llamo…", completes: "name" },
    { waiter: "Mucho gusto. ¿De dónde eres?", en: "Nice to meet you. Where are you from?", you: "Soy de Kenia.", keys: ["soy de", "vivo en", "de"], hint: "soy de…", completes: "from" },
    { waiter: "¡Qué bien! Yo soy de Madrid.", en: "How nice! I am from Madrid.", you: "¿Qué tal?", keys: ["que tal", "como estas", "y tu"], completes: "ask" },
  ],
  closing: { waiter: "Muy bien, gracias. ¡Hasta luego!", en: "Very well, thank you. See you later!" },
  words: ["llamo", "gusto", "eres"],
};

const cafeDef: CheckpointDef = {
  title: "At the café",
  who: "the waiter",
  kind: "sunny",
  prop: "coffee",
  tint: "var(--tint-peach)",
  scene: "You are in a café in Madrid. Order a drink and something to eat, ask how much it costs, and pay.",
  headline: "You can order at a café",
  tasks: [
    { id: "drink", label: "Order a drink", doneWhen: "You named a drink" },
    { id: "food", label: "Order food", doneWhen: "You named something to eat" },
    { id: "price", label: "Ask the price", doneWhen: "You asked in Spanish" },
    { id: "pay", label: "Pay", doneWhen: "You asked for the bill or said how you will pay" },
  ],
  turns: [
    { waiter: "¡Hola! ¿Qué quieres?", en: "Hello! What would you like?", you: "Hola. Un café, por favor.", keys: ["cafe", "te", "agua"], completes: "drink" },
    { waiter: "Muy bien. ¿Y para comer?", en: "Very good. And to eat?", you: "Un bocadillo, por favor.", keys: ["bocadillo", "ensalada", "tortilla"], hint: "un bocadillo", completes: "food" },
    { waiter: "Perfecto. Un café y un bocadillo.", en: "Perfect. A coffee and a sandwich.", you: "¿Cuánto cuesta?", keys: ["cuanto"], completes: "price" },
    { waiter: "Son seis euros.", en: "That's six euros.", you: "La cuenta, por favor.", keys: ["cuenta", "tarjeta", "efectivo", "pago"], note: "Careful: “la cuenta”, not “el cuenta”.", completes: "pay" },
  ],
  closing: { waiter: "Claro, la cuenta. Aquí tiene.", en: "Of course, the bill. Here you are." },
  words: ["bocadillo", "cuenta", "euros"],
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
    { id: "ticket", label: "Buy a ticket", doneWhen: "You asked for a ticket" },
  ],
  turns: [
    { waiter: "¡Hola! ¿Necesita ayuda?", en: "Hello! Do you need help?", you: "Perdone, ¿dónde está la estación?", keys: ["donde"], completes: "ask" },
    { waiter: "Todo recto y a la derecha.", en: "Straight ahead and to the right.", you: "Todo recto, a la derecha. Gracias.", keys: ["recto", "derecha", "gracias"], hint: "todo recto", completes: "follow" },
    { waiter: "De nada.", en: "You are welcome.", you: "¿Está lejos?", keys: ["lejos", "cerca"], completes: "far" },
    { waiter: "No, está muy cerca.", en: "No, it is very near.", you: "Un billete, por favor.", keys: ["billete"], note: "“Billete” sounds like bi-YE-te.", completes: "ticket" },
  ],
  closing: { waiter: "Buen viaje.", en: "Have a good trip." },
  words: ["estación", "derecha", "billete"],
};

export const checkpoints: Record<number, CheckpointDef> = { 1: helloDef, 2: cafeDef, 3: streetDef };
export const checkpointFor = (unitId: number): CheckpointDef => checkpoints[unitId] ?? helloDef;
