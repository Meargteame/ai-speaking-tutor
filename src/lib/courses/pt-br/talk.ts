/** Role-play scenarios for free talk: Camila plays a role, the learner has goals to reach. */
import type { Scenario, TasteLine } from "@/lib/course/types";

/** The example chat shown before free talk opens. */
export const taste: TasteLine[] = [
  { who: "partner", es: "Oi! Qual é o seu nome?", en: "Hi! What's your name?" },
  { who: "you", es: "Eu me chamo Sam. Eu sou de Londres." },
  { who: "partner", es: "Prazer, Sam! Você gosta de Londres?", en: "Nice to meet you, Sam! Do you like London?" },
];

export const scenarios: Scenario[] = [
  { id: "taxi", title: "Take a taxi", blurb: "Tell the driver where to go", icon: "plane", tint: "var(--tint-blue)", role: "a friendly taxi driver", setting: "The learner gets into your taxi in a Brazilian city.",
    goals: [{ id: "where", label: "Say where you want to go" }, { id: "price", label: "Ask how much it costs" }, { id: "thanks", label: "Say thank you and goodbye" }],
    starters: ["Para o hotel, por favor", "Quanto custa?", "Pode parar aqui, por favor?", "Obrigado, tchau"] },
  { id: "restaurant", title: "Dinner for two", blurb: "Get a table, order, pay", icon: "coffee", tint: "var(--tint-peach)", role: "a waiter in a small restaurant", setting: "The learner arrives at your restaurant in the evening.",
    goals: [{ id: "table", label: "Ask for a table" }, { id: "order", label: "Order something to eat or drink" }, { id: "bill", label: "Ask for the check" }],
    starters: ["Uma mesa para dois, por favor", "Queria uma sopa", "O cardápio, por favor", "A conta, por favor"] },
  { id: "hotel", title: "Hotel check-in", blurb: "Reservation, breakfast, wi-fi", icon: "key", tint: "var(--tint-lilac)", role: "a hotel receptionist", setting: "The learner arrives at the hotel desk after a long trip.",
    goals: [{ id: "booking", label: "Say you have a reservation" }, { id: "breakfast", label: "Ask what time breakfast is" }, { id: "wifi", label: "Ask for the wi-fi password" }],
    starters: ["Tenho uma reserva", "Meu nome é...", "A que horas é o café da manhã?", "Qual é a senha do wi-fi?"] },
  { id: "pharmacy", title: "At the pharmacy", blurb: "Say what hurts, ask for help", icon: "target", tint: "var(--tint-green)", role: "a kind pharmacist", setting: "The learner comes into your pharmacy feeling unwell.",
    goals: [{ id: "problem", label: "Say what is wrong" }, { id: "medicine", label: "Ask for something to help" }, { id: "price", label: "Ask how much it is" }],
    starters: ["Estou com dor de cabeça", "Tem algo para dor de garganta?", "Quanto custa?", "Obrigado"] },
  { id: "colleague", title: "Meet a colleague", blurb: "Introduce yourself at work", icon: "briefcase", tint: "var(--tint-blue)", role: "a new colleague on the learner's first day at work", setting: "The learner meets you for the first time.",
    goals: [{ id: "name", label: "Say your name" }, { id: "from", label: "Say where you are from or live" }, { id: "ask", label: "Ask the other person a question" }],
    starters: ["Eu me chamo...", "Eu sou de...", "Eu moro em...", "E você?"] },
  { id: "way", title: "Ask the way", blurb: "Find a place in the city", icon: "chat", tint: "var(--tint-peach)", role: "a helpful passer-by", setting: "The learner stops you on the street, looking lost.",
    goals: [{ id: "ask", label: "Ask where a place is" }, { id: "far", label: "Ask if it is far" }, { id: "thanks", label: "Say thank you" }],
    starters: ["Com licença, onde fica a estação?", "Fica longe?", "À direita", "Muito obrigado"] },
];
