/** Role-play scenarios for free talk: Mio plays a role, the learner has goals to reach. */
import type { Scenario, TasteLine } from "@/lib/course/types";

/** The example chat shown before free talk opens. */
export const taste: TasteLine[] = [
  { who: "partner", es: "Konnichiwa! Onamae wa nan desu ka", en: "Hello! What's your name?" },
  { who: "you", es: "Watashi wa Sam desu. Rondon kara kimashita." },
  { who: "partner", es: "Hajimemashite, Sam-san! Rondon wa dō desu ka", en: "Nice to meet you, Sam! How is London?" },
];

export const scenarios: Scenario[] = [
  { id: "taxi", title: "Take a taxi", blurb: "Tell the driver where to go", icon: "plane", tint: "var(--tint-blue)", role: "a friendly taxi driver", setting: "The learner gets into your taxi in a Japanese city.",
    goals: [{ id: "where", label: "Say where you want to go" }, { id: "price", label: "Ask how much it costs" }, { id: "thanks", label: "Say thank you and goodbye" }],
    starters: ["Hoteru made onegaishimasu", "Ikura desu ka", "Koko de ii desu", "Arigatō gozaimasu"] },
  { id: "restaurant", title: "Dinner for two", blurb: "Get a table, order, pay", icon: "coffee", tint: "var(--tint-peach)", role: "a waiter in a small izakaya", setting: "The learner arrives at your restaurant in the evening.",
    goals: [{ id: "table", label: "Ask for a table" }, { id: "order", label: "Order something to eat or drink" }, { id: "bill", label: "Ask for the bill" }],
    starters: ["Futari desu", "Biiru o kudasai", "Osusume wa nan desu ka", "Okaikei o onegaishimasu"] },
  { id: "hotel", title: "Hotel check-in", blurb: "Reservation, breakfast, wifi", icon: "key", tint: "var(--tint-lilac)", role: "a hotel receptionist", setting: "The learner arrives at the hotel desk after a long trip.",
    goals: [{ id: "booking", label: "Say you have a reservation" }, { id: "breakfast", label: "Ask what time breakfast is" }, { id: "wifi", label: "Ask for the wifi password" }],
    starters: ["Yoyaku shite imasu", "Watashi wa ... desu", "Asagohan wa nanji desu ka", "Wai-fai no pasuwaado wa nan desu ka"] },
  { id: "pharmacy", title: "At the pharmacy", blurb: "Say what hurts, ask for help", icon: "target", tint: "var(--tint-green)", role: "a kind pharmacist", setting: "The learner comes into your pharmacy feeling unwell.",
    goals: [{ id: "problem", label: "Say what is wrong" }, { id: "medicine", label: "Ask for something to help" }, { id: "price", label: "Ask how much it is" }],
    starters: ["Atama ga itai desu", "Nodo ga itai desu", "Ikura desu ka", "Arigatō gozaimasu"] },
  { id: "colleague", title: "Meet a colleague", blurb: "Introduce yourself at work", icon: "briefcase", tint: "var(--tint-blue)", role: "a new colleague on the learner's first day at work", setting: "The learner meets you for the first time.",
    goals: [{ id: "name", label: "Say your name" }, { id: "from", label: "Say where you are from or live" }, { id: "ask", label: "Ask the other person a question" }],
    starters: ["Hajimemashite", "Watashi wa ... desu", "Igirisu kara kimashita", "Yoroshiku onegaishimasu"] },
  { id: "way", title: "Ask the way", blurb: "Find a place in the city", icon: "chat", tint: "var(--tint-peach)", role: "a helpful passer-by", setting: "The learner stops you on the street, looking lost.",
    goals: [{ id: "ask", label: "Ask where a place is" }, { id: "far", label: "Ask if it is far" }, { id: "thanks", label: "Say thank you" }],
    starters: ["Sumimasen, eki wa doko desu ka", "Tōi desu ka", "Migi desu ka", "Arigatō gozaimasu"] },
];
